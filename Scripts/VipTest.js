// NAME: VIP Response Test
// AUTHOR: Hubert-Hao
// PLATFORM: Quantumult X

const data = {
    isVip: true,
    vipLevel: 1,
    expireTime: "2099-12-31"
};

$done({
    body: JSON.stringify(data)
});
