import{bZ as j,d6 as n,dj as $,d7 as o}from"./index-BdzjDxZS.js";import{m as g,l as a,o as d,c as h}from"./ethers-o2ntbbx0-BHTZEGfx.js";import{r as k}from"./getFormattedUsdFromLamports-De3U9GlO-C446pzMl.js";import{t as y}from"./transaction-BNTP-bFm-CrebgH-D.js";const O=({weiQuantities:e,tokenPrice:t,tokenSymbol:s})=>{let i=a(e),r=t?d(i,t):void 0,l=h(i,s);return n.jsx(c,{children:r||l})},P=({weiQuantities:e,tokenPrice:t,tokenSymbol:s})=>{let i=a(e),r=t?d(i,t):void 0,l=h(i,s);return n.jsx(c,{children:r?n.jsxs(n.Fragment,{children:[n.jsx(S,{children:"USD"}),r==="<$0.01"?n.jsxs(x,{children:[n.jsx(p,{children:"<"}),"$0.01"]}):r]}):l})},D=({quantities:e,tokenPrice:t,tokenSymbol:s="SOL",tokenDecimals:i=9})=>{let r=e.reduce(((u,f)=>u+f),0n),l=t&&s==="SOL"&&i===9?k(r,t):void 0,m=s==="SOL"&&i===9?y(r):`${j(r,i)} ${s}`;return n.jsx(c,{children:l?n.jsx(n.Fragment,{children:l==="<$0.01"?n.jsxs(x,{children:[n.jsx(p,{children:"<"}),"$0.01"]}):l}):m})};let c=o.span`
  font-size: 14px;
  line-height: 140%;
  display: flex;
  gap: 4px;
  align-items: center;
`,S=o.span`
  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
`,p=o.span`
  font-size: 10px;
`,x=o.span`
  display: flex;
  align-items: center;
`;function v(e,t){return`https://explorer.solana.com/account/${e}?chain=${t}`}const F=e=>n.jsx(b,{href:e.chainType==="ethereum"?g(e.chainId,e.walletAddress):v(e.walletAddress,e.chainId),target:"_blank",children:$(e.walletAddress)});let b=o.a`
  &:hover {
    text-decoration: underline;
  }
`;export{D as f,P as h,O as p,F as y};
