
// SPDX-License-Identifier: MIT

/*
               .
              /=\\
             /===\ \
            /=====\' \
           /=======\'' \
          /=========\ ' '\
         /===========\''   \
        /=============\ ' '  \          https://bricks.finance
       /===============\   ''  \        https://t.me/bricksfinance_eth
      /=================\' ' ' ' \      https://x.com/bricksfinance
     /===================\' ' '  ' \
    /=====================\' '   ' ' \
   /=======================\  '   ' /
  /=========================\   ' /
 /===========================\'  /
/=============================\/

*/

pragma solidity >=0.8.9;

interface IERC20 {
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address to, uint256 amount) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

interface IToken {
    function creator() external view returns (address);
}

interface IMintable {
    function mint(address to, uint256 amount) external;
}

interface IWETH {
    function withdraw(uint256 amount) external;
}

interface IUniswapV3Factory {
    function getPool(address tokenA, address tokenB, uint24 fee) external view returns (address);
}

interface ISwapRouter02 {
    struct ExactInputSingleParams {
        address tokenIn;
        address tokenOut;
        uint24 fee;
        address recipient;
        uint256 amountIn;
        uint256 amountOutMinimum;
        uint160 sqrtPriceLimitX96;
    }

    function exactInputSingle(ExactInputSingleParams calldata params)
        external
        payable
        returns (uint256 amountOut);
}

interface INonfungiblePositionManager {
    struct MintParams {
        address token0;
        address token1;
        uint24 fee;
        int24 tickLower;
        int24 tickUpper;
        uint256 amount0Desired;
        uint256 amount1Desired;
        uint256 amount0Min;
        uint256 amount1Min;
        address recipient;
        uint256 deadline;
    }

    function factory() external view returns (address);
    function WETH9() external view returns (address);

    function positions(uint256 tokenId) external view returns (
        uint96 nonce,
        address operator,
        address token0,
        address token1,
        uint24 fee,
        int24 tickLower,
        int24 tickUpper,
        uint128 liquidity,
        uint256 feeGrowthInside0LastX128,
        uint256 feeGrowthInside1LastX128,
        uint128 tokensOwed0,
        uint128 tokensOwed1
    );

    function createAndInitializePoolIfNecessary(
        address token0,
        address token1,
        uint24 fee,
        uint160 sqrtPriceX96
    ) external returns (address pool);

    function mint(MintParams calldata params) external returns (
        uint256 tokenId,
        uint128 liquidity,
        uint256 amount0,
        uint256 amount1
    );

    struct CollectParams {
        uint256 tokenId;
        address recipient;
        uint128 amount0Max;
        uint128 amount1Max;
    }

    function collect(CollectParams calldata params) external payable returns (
        uint256 amount0,
        uint256 amount1
    );

    function getApproved(uint256 tokenId) external view returns (address);
    function isApprovedForAll(address owner, address operator) external view returns (bool);
    function ownerOf(uint256 tokenId) external view returns (address);
    function balanceOf(address owner) external view returns (uint256);
    function tokenOfOwnerByIndex(address owner, uint256 index) external view returns (uint256);
}


contract Factory {
    event ERC20TokenCreated(address tokenAddress);

    struct TokenInfo {
        address tokenAddress;
        string name;
        string symbol;
        address deployer;
        uint256 time;
        string metadata;
        uint256 marketCapInETH;
    }

    mapping(uint256 => TokenInfo) public deployedTokens;
    uint256 public tokenCount = 0;
    address public platformController;
    bool public deployCoinEnabled = true;
    address public platformCoin;
    
    // Mapping to track tokens deployed by each user
    mapping(address => uint256[]) public deployerTokens;

    address public constant POSITION_MANAGER = 0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1;
    address public constant WETH = 0x4200000000000000000000000000000000000006;
    address public constant SWAP_ROUTER = 0x2626664c2603336E57B271c5C0b26F421741e481;

    uint24 private constant FEE_TIER = 10000;
    uint256 private constant VIRTUAL_ETH = 1.5 ether;
    uint256 private constant TOTAL_SUPPLY = 1000000000 * 10**18; // Plateforme
    uint256 private constant CREATED_TOKEN_SUPPLY = 1000000000 * 10**18; // Created tokens
    uint256 private constant MAX_DEPLOYMENT_BUY_PERCENTAGE = 25; // 2.5% maximum deployment buy percentage (25/10)
    
    // Halving system constants
    uint256 private constant INITIAL_REWARD_PERCENTAGE = 2; // 0.02% (2 basis points)
    uint256 private constant HALVING_PERIOD = 50; // Halving every 50 blocks
    
    // Halving system variables
    uint256 public halvingStartBlock;
    
    event TokenPurchased(address buyer, address tokenOut, uint256 ethSpent, uint256 tokensReceived);
    event PlatformTokensRewarded(address deployer, uint256 amount, uint256 currentReward);

    constructor() {
        platformController = msg.sender;
    }

    receive() external payable {}

    // Calculate the current deployment reward based on halving system
    function getCurrentDeploymentReward() public view returns (uint256) {
        if (halvingStartBlock == 0 || platformCoin == address(0)) {
            return 0;
        }
        
        // Prevent underflow: if current block is before halving start, return 0
        if (block.number < halvingStartBlock) {
            return 0;
        }
        
        uint256 blocksPassed = block.number - halvingStartBlock;
        uint256 halvingPeriods = blocksPassed / HALVING_PERIOD;
        
        // Calculate reward: initial_reward / (2^halving_periods)
        // 0.02% of total platform supply = (TOTAL_SUPPLY * 2) / 10000
        uint256 baseReward = (TOTAL_SUPPLY * INITIAL_REWARD_PERCENTAGE) / 10000;
        
        // Apply halving: divide by 2^halvingPeriods
        if (halvingPeriods >= 64) {
            // Prevent overflow, reward becomes essentially 0 after 64 halvings
            return 0;
        }
        
        return baseReward >> halvingPeriods; // Right shift is equivalent to dividing by 2^n
    }

    // Calculate blocks remaining until the next halving
    function getBlocksUntilNextHalving() public view returns (uint256) {
        if (halvingStartBlock == 0) {
            return 0; // Halving system not started yet
        }
        
        // Prevent underflow: if current block is before halving start
        if (block.number < halvingStartBlock) {
            return halvingStartBlock - block.number + HALVING_PERIOD;
        }
        
        uint256 blocksPassed = block.number - halvingStartBlock;
        uint256 completedPeriods = blocksPassed / HALVING_PERIOD;
        uint256 nextHalvingBlock = halvingStartBlock + (completedPeriods + 1) * HALVING_PERIOD;
        
        // If we're exactly at a halving block, return HALVING_PERIOD for the next one
        if (block.number >= nextHalvingBlock) {
            return HALVING_PERIOD;
        }
        
        return nextHalvingBlock - block.number;
    }

    function constructPyramid(string memory _name, string memory _symbol, string memory _metadata) public payable {
        require(msg.sender == platformController, "Caller is not controller");
        require(deployCoinEnabled, "Token deployment is currently disabled");
        require(platformCoin == address(0), "Platform coin already deployed");
        
        // 1. Deploy platform token
        Token t = new Token(
            _name,
            _symbol,
            msg.sender,
            address(this),
            true // Platform token = 1B supply
        );
        emit ERC20TokenCreated(address(t));

        address coin_address = address(t);
        platformCoin = coin_address;
        
        // Initialize halving system starting from current block
        halvingStartBlock = block.number;

        deployedTokens[tokenCount] = TokenInfo({
            tokenAddress: coin_address,
            name: _name,
            symbol: _symbol,
            deployer: msg.sender,
            time: block.timestamp,
            metadata: _metadata,
            marketCapInETH: 0
        });

        deployerTokens[msg.sender].push(tokenCount);
        tokenCount++;

        // 2. Open platform (create liquidity)
        provideLiquidityWithWETH(platformCoin, WETH);

        // 3. If ETH sent, buy platform tokens
        if (msg.value > 0) {
            ISwapRouter02(SWAP_ROUTER).exactInputSingle{ value: msg.value }(
                ISwapRouter02.ExactInputSingleParams({
                    tokenIn: WETH,
                    tokenOut: platformCoin,
                    fee: 10000,
                    recipient: address(this),
                    amountIn: msg.value,
                    amountOutMinimum: 0,
                    sqrtPriceLimitX96: 0
                })
            );
            
            IERC20 token = IERC20(platformCoin);
            uint256 tokensReceived = token.balanceOf(address(this));
            token.transfer(msg.sender, tokensReceived);
        }
    }

    function deployBricks(string memory _name, string memory _symbol, string memory _metadata) public payable {
        require(deployCoinEnabled, "Token deployment is currently disabled");
        
        Token t = new Token(
            _name,
            _symbol,
            msg.sender,
            address(this),
            false
        );
        emit ERC20TokenCreated(address(t));

        address coin_address = address(t);
        
        require(IERC20(coin_address).balanceOf(address(this)) == CREATED_TOKEN_SUPPLY, "Token balance incorrect");

        deployedTokens[tokenCount] = TokenInfo({
            tokenAddress: coin_address,
            name: _name,
            symbol: _symbol,
            deployer: msg.sender,
            time: block.timestamp,
            metadata: _metadata,
            marketCapInETH: 0
        });

        deployerTokens[msg.sender].push(tokenCount);
        tokenCount++;

        provideLiquidityWithWETH(coin_address, WETH);

        if (msg.value > 0) {
            // Check maximum buy limit (2.5% of total supply)
            uint256 maxBuyTokens = (CREATED_TOKEN_SUPPLY * MAX_DEPLOYMENT_BUY_PERCENTAGE) / 1000;
            
            ISwapRouter02(SWAP_ROUTER).exactInputSingle{ value: msg.value }(
                ISwapRouter02.ExactInputSingleParams({
                    tokenIn: WETH,
                    tokenOut: coin_address,
                    fee: 10000,
                    recipient: address(this),
                    amountIn: msg.value,
                    amountOutMinimum: 0,
                    sqrtPriceLimitX96: 0
                })
            );
            
            IERC20 token = IERC20(coin_address);
            uint256 tokensReceived = token.balanceOf(address(this));
            
            require(tokensReceived <= maxBuyTokens, "Cannot buy more than 2.5% of supply in deployment");
            
            token.transfer(msg.sender, tokensReceived);
        }

        // Distribute halving rewards in platform tokens to the deployer
        if (platformCoin != address(0) && halvingStartBlock > 0) {
            uint256 currentReward = getCurrentDeploymentReward();
            if (currentReward > 0) {
                try IMintable(platformCoin).mint(msg.sender, currentReward) {
                    emit PlatformTokensRewarded(msg.sender, currentReward, currentReward);
                } catch {
                    // Silently fail if minting fails, don't revert the whole transaction
                }
            }
        }
    }

    function getDeploysByPage(uint256 page, uint256 order) public view returns (TokenInfo[] memory) {
        uint256 itemsPerPage = 50;
        require(tokenCount > 0, "No tokens deployed");

        uint256 totalPages = (tokenCount + itemsPerPage - 1) / itemsPerPage;
        require(page < totalPages, "Page out of range");

        uint256 start;
        uint256 end;
        uint256 j = 0;

        if (order == 0) {
            // Newest first
            start = tokenCount > (page + 1) * itemsPerPage ? tokenCount - (page + 1) * itemsPerPage : 0;
            end = tokenCount - page * itemsPerPage;
            if (end > tokenCount) end = tokenCount;
        } else {
            // Oldest first
            start = page * itemsPerPage;
            end = start + itemsPerPage;
            if (end > tokenCount) end = tokenCount;
        }

        TokenInfo[] memory tokens = new TokenInfo[](end - start);
        address weth = INonfungiblePositionManager(POSITION_MANAGER).WETH9();
        address factory = INonfungiblePositionManager(POSITION_MANAGER).factory();

        for (uint256 i = start; i < end; i++) {
            uint256 index = order == 0 ? end - 1 - (i - start) : i;
            TokenInfo memory info = deployedTokens[index];

            uint256 marketCap = 0;
            address pool = IUniswapV3Factory(factory).getPool(info.tokenAddress, weth, 10000);
            if (pool != address(0)) {
                uint256 wethInPool = IERC20(weth).balanceOf(pool);
                uint256 tokenInPool = IERC20(info.tokenAddress).balanceOf(pool);
                uint256 totalSupply = IERC20(info.tokenAddress).totalSupply();

                if (tokenInPool > 0) {
                    marketCap = ((wethInPool + 1.5 ether) * totalSupply) / tokenInPool;
                }
            }

            tokens[j++] = TokenInfo({
                tokenAddress: info.tokenAddress,
                name: info.name,
                symbol: info.symbol,
                deployer: info.deployer,
                time: info.time,
                metadata: info.metadata,
                marketCapInETH: marketCap
            });
        }

        return tokens;
    }

    function getTokensByDeployer(address deployer) external view returns (TokenInfo[] memory) {
        uint256[] memory tokenIds = deployerTokens[deployer];
        TokenInfo[] memory userTokens = new TokenInfo[](tokenIds.length);
        
        for (uint256 i = 0; i < tokenIds.length; i++) {
            userTokens[i] = deployedTokens[tokenIds[i]];
        }
        
        return userTokens;
    }

    function withdrawFeesWETH() external {
        require(msg.sender == platformController, "Caller is not controller");
        uint256 wethBalance = IERC20(WETH).balanceOf(address(this));
        require(wethBalance > 0, "No WETH to withdraw");

        IWETH(WETH).withdraw(wethBalance);

        (bool success, ) = msg.sender.call{ value: wethBalance }("");
        require(success, "ETH transfer failed");
    }

    function withdrawFeesETH() external {
        require(msg.sender == platformController, "Caller is not controller");

        uint256 ethBalance = address(this).balance;
        require(ethBalance > 0, "No ETH to withdraw");

        (bool success, ) = msg.sender.call{ value: ethBalance }("");
        require(success, "ETH transfer failed");
    }


    function provideLiquidityWithWETH(address tokenA, address tokenB) internal {
        // tokenA = platformCoin, tokenB = WETH - EXACT COPY from function.sol
        bool tokenAIsToken0 = tokenA < tokenB;
        
        address token0 = tokenAIsToken0 ? tokenA : tokenB;
        address token1 = tokenAIsToken0 ? tokenB : tokenA;

        IERC20(token0).approve(POSITION_MANAGER, type(uint256).max);
        IERC20(token1).approve(POSITION_MANAGER, type(uint256).max);

        INonfungiblePositionManager manager = INonfungiblePositionManager(POSITION_MANAGER);

        // EXACT parameters from function.sol that worked
        uint160 sqrtPriceX96 = tokenAIsToken0
            ? 3068365595550320841079178
            : 2045645379722529521098596513701367;

        int24 tickLower = tokenAIsToken0 ? int24(-203000) : int24(-887200);
        int24 tickUpper = tokenAIsToken0 ? int24(887200) : int24(203000);

        uint256 amount0Desired = tokenAIsToken0 ? 1000000000000000000000000000 : 0;
        uint256 amount1Desired = tokenAIsToken0 ? 0 : 1000000000000000000000000000;

        manager.createAndInitializePoolIfNecessary(token0, token1, 10000, sqrtPriceX96);

        manager.mint(
            INonfungiblePositionManager.MintParams({
                token0: token0,
                token1: token1,
                fee: 10000, // ORIGINAL fee from function.sol
                tickLower: tickLower,
                tickUpper: tickUpper,
                amount0Desired: amount0Desired,
                amount1Desired: amount1Desired,
                amount0Min: 0,
                amount1Min: 0,
                recipient: address(this),
                deadline: block.timestamp
            })
        );
    }

    function claimFeesPlatform(uint256 tokenId) external returns (uint256 amount0, uint256 amount1) {
        require(msg.sender == platformController, "Only platform controller");
        
        (
            , // nonce
            , // operator
            address token0Raw,
            address token1Raw,
            , , , , , , , 
        ) = INonfungiblePositionManager(POSITION_MANAGER).positions(tokenId);

        // Ensure this is platform token pool (platform token + WETH)
        address token0 = token0Raw;
        address token1 = token1Raw;

        if (token0Raw == WETH && token1Raw != WETH) {
            token0 = token1Raw;
            token1 = token0Raw;
        }

        require(token0 == platformCoin, "token0 must be platform token");
        require(token1 == WETH, "token1 must be WETH");

        uint256 beforeToken0 = IERC20(token0).balanceOf(address(this));
        uint256 beforeToken1 = IERC20(token1).balanceOf(address(this));

        INonfungiblePositionManager.CollectParams memory params = INonfungiblePositionManager.CollectParams({
            tokenId: tokenId,
            recipient: address(this),
            amount0Max: type(uint128).max,
            amount1Max: type(uint128).max
        });

        INonfungiblePositionManager(POSITION_MANAGER).collect(params);

        uint256 collected0 = IERC20(token0).balanceOf(address(this)) - beforeToken0;
        uint256 collected1 = IERC20(token1).balanceOf(address(this)) - beforeToken1;

        // Burn 50% of platform tokens
        if (collected0 > 0) {
            uint256 half = collected0 / 2;
            IERC20(token0).transfer(address(0x000000000000000000000000000000000000dEaD), half);
        }
        
        // Send 50% of WETH to platform controller
        if (collected1 > 0) {
            uint256 half = collected1 / 2;
            IWETH(token1).withdraw(half);
            (bool success, ) = payable(platformController).call{value: half}("");
            require(success, "ETH transfer to platform controller failed");
        }

        return (collected0, collected1);
    }

    function collectFees(uint256 tokenId) external returns (uint256 amount0, uint256 amount1) {
        (
            , // nonce
            , // operator
            address token0Raw,
            address token1Raw,
            , , , , , , , 
        ) = INonfungiblePositionManager(POSITION_MANAGER).positions(tokenId);

        // Ensure token1 is always platform token for created tokens
        address token0 = token0Raw;
        address token1 = token1Raw;

        if (token0Raw == platformCoin && token1Raw != platformCoin) {
            token0 = token1Raw;
            token1 = token0Raw;
        }

        require(token0 != platformCoin, "Use claimFeesPlatform for platform token");
        require(token1 == platformCoin, "token1 must be platform token");

        address creator = IToken(token0).creator();
        require(msg.sender == creator || msg.sender == platformController, "Not authorized");

        uint256 beforeToken0 = IERC20(token0).balanceOf(address(this));
        uint256 beforeToken1 = IERC20(token1).balanceOf(address(this));

        INonfungiblePositionManager.CollectParams memory params = INonfungiblePositionManager.CollectParams({
            tokenId: tokenId,
            recipient: address(this),
            amount0Max: type(uint128).max,
            amount1Max: type(uint128).max
        });

        INonfungiblePositionManager(POSITION_MANAGER).collect(params);

        uint256 collected0 = IERC20(token0).balanceOf(address(this)) - beforeToken0;
        uint256 collected1 = IERC20(token1).balanceOf(address(this)) - beforeToken1;

        if (collected0 > 0) {
            IERC20(token0).transfer(address(0x000000000000000000000000000000000000dEaD), collected0);
        }
        
        // Handle platform token fees
        if (collected1 > 0) {
            // 0.25% to creator, 0.25% burned
            uint256 quarter = collected1 / 4;
            uint256 toCreator = quarter; // 0.25%
            uint256 toBurn = quarter; // 0.25%
            
            // Send 0.25% to creator
            if (toCreator > 0) {
                IERC20(token1).transfer(creator, toCreator);
            }
            
            // Burn 0.25%
            if (toBurn > 0) {
                IERC20(token1).transfer(address(0x000000000000000000000000000000000000dEaD), toBurn);
            }
            
        }

        return (collected0, collected1);
    }

    function findPositionId(address tokenAddress) public view returns (uint256) {
        require(tokenAddress != address(0), "Invalid token address");
        
        INonfungiblePositionManager manager = INonfungiblePositionManager(POSITION_MANAGER);
        uint256 balance = manager.balanceOf(address(this));
        
        for (uint256 i = 0; i < balance; i++) {
            uint256 tokenId = manager.tokenOfOwnerByIndex(address(this), i);
            
            (
                , // nonce
                , // operator  
                address token0,
                address token1,
                , // fee
                , // tickLower
                , // tickUpper
                , // liquidity
                , // feeGrowthInside0LastX128
                , // feeGrowthInside1LastX128
                , // tokensOwed0
                  // tokensOwed1
            ) = manager.positions(tokenId);
            
            // Check if this position matches our token pair
            if ((token0 == tokenAddress && token1 == platformCoin) || 
                (token0 == platformCoin && token1 == tokenAddress)) {
                return tokenId;
            }
        }
        
        revert("Position not found for this token");
    }
}


import "./ERC20Burnable.sol";



contract Token is ERC20, ERC20Burnable {
    address public platform;
    address public creator;
    uint256 private launchBlock;
    uint256 private maxTxAmount;
    uint256 private constant LAUNCH_PERIOD = 5; // 5 blocks launch period
    uint256 private constant MAX_WALLET_PERCENTAGE = 25; // 2.5% of total supply (25/10)

    address public constant POSITION_MANAGER = 0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1;
    address public constant WETH = 0x4200000000000000000000000000000000000006;
    
    mapping(address => uint256) private tokensFromPoolPerOrigin;



    constructor(
        string memory _name,
        string memory _symbol,
        address _creator,
        address _platform,
        bool _isPlatformToken
    ) ERC20(_name, _symbol) {
        platform = _platform;
        creator = _creator;
        launchBlock = block.number;
        
        // Platform token = 1B, Created tokens = 10,000,000B (10 quadrillions)
        uint256 totalTokens = _isPlatformToken ? 
            1000000000 * 10 ** decimals() : 
            1000000000 * 10 ** decimals();
        maxTxAmount = (totalTokens * MAX_WALLET_PERCENTAGE) / 1000;
        
        _mint(_platform, totalTokens);
    }

    function _update(address from, address to, uint256 value) internal override {
        if (block.number > launchBlock && block.number <= launchBlock + LAUNCH_PERIOD) {
            // Get pool address for exemption
            address factory = INonfungiblePositionManager(POSITION_MANAGER).factory();
            address pool = IUniswapV3Factory(factory).getPool(address(this), WETH, 10000);
            
            if (from == pool && to != platform && to != creator) {
                tokensFromPoolPerOrigin[tx.origin] += value;
                require(
                    tokensFromPoolPerOrigin[tx.origin] <= maxTxAmount*110/100,
                    "Keeping 2.75% pool Limits In control"
                );
            }
            
            if (to != creator && to != platform && to != pool && from != address(0)) {
                require(
                    balanceOf(to) + value <= maxTxAmount,
                    "Max wallet limit (2.5%) exceeded during launch period"
                );
            }
        }
        
        // Block all buys at launch block except exempted transfers
        if (block.number == launchBlock && 
            from != address(0) && 
            to != platform && 
            from != platform &&
            !(from == platform && to == creator)) { // Only platform can send to creator
            revert("No buys allowed during launch block!");
        }
        
        super._update(from, to, value);
    }

    function getTokenPair() public view returns (address,address,address){
        address find_factory = INonfungiblePositionManager(POSITION_MANAGER).factory();
        address find_pool = IUniswapV3Factory(find_factory).getPool(address(this), WETH, 10000);
        return (find_pool,address(this),find_factory);
    }
    
    function isLaunchPeriodActive() public view returns (bool) {
        return block.number < launchBlock + LAUNCH_PERIOD;
    }
    
    // Mint function only callable by platform (for halving rewards)
    function mint(address to, uint256 amount) external {
        require(msg.sender == platform, "Only platform can mint tokens");
        _mint(to, amount);
    }
}