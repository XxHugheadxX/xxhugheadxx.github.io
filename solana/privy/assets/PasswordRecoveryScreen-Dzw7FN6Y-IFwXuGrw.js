import{d3 as a,d9 as _,da as $,d1 as E,d6 as e,eL as I,eM as O,e8 as U,d7 as p,ei as W}from"./index-Bm09Q1sT.js";import{F as N}from"./ShieldCheckIcon-CtqbV7y4.js";import{n as V}from"./ModalHeader-DwjVHxNn-M3imyAgi.js";import{l as F}from"./Layouts-CaU-iybi-C9EayMXB.js";import{g as H,h as M,y as z,w as B,k as L}from"./shared-DHCXBpBN-Bp3bE1fR.js";import{w as s}from"./Screen-DtxDr8G4-9FEGwjIJ.js";import"./index-CWARkn2w-BlM-5ULr.js";const re={component:()=>{let[o,y]=a.useState(!0),{authenticated:m,user:j}=_(),{walletProxy:i,closePrivyModal:v,createAnalyticsEvent:x,client:b}=$(),{navigate:k,data:A,onUserCloseViaDialogOrKeybindRef:C}=E(),[l,S]=a.useState(void 0),[f,d]=a.useState(""),[c,w]=a.useState(!1),{entropyId:u,entropyIdVerifier:P,onCompleteNavigateTo:g,onSuccess:h,onFailure:R}=A.recoverWallet,n=(r="User exited before their wallet could be recovered")=>{v({shouldCallAuthOnSuccess:!1}),R(typeof r=="string"?new U(r):r)};return C.current=n,a.useEffect((()=>{if(!m)return n("User must be authenticated and have a Privy wallet before it can be recovered")}),[m]),e.jsxs(s,{children:[e.jsx(s.Header,{icon:N,title:"Enter your password",subtitle:"Please provision your account on this new device. To continue, enter your recovery password.",showClose:!0,onClose:n}),e.jsx(s.Body,{children:e.jsx(q,{children:e.jsxs("div",{children:[e.jsxs(H,{children:[e.jsx(M,{type:o?"password":"text",onChange:r=>(t=>{t&&S(t)})(r.target.value),disabled:c,style:{paddingRight:"2.3rem"}}),e.jsx(z,{style:{right:"0.75rem"},children:o?e.jsx(B,{onClick:()=>y(!1)}):e.jsx(L,{onClick:()=>y(!0)})})]}),!!f&&e.jsx(D,{children:f})]})})}),e.jsxs(s.Footer,{children:[e.jsx(s.HelpText,{children:e.jsxs(F,{children:[e.jsx("h4",{children:"Why is this necessary?"}),e.jsx("p",{children:"You previously set a password for this wallet. This helps ensure only you can access it"})]})}),e.jsx(s.Actions,{children:e.jsx(K,{loading:c||!i,disabled:!l,onClick:async()=>{w(!0);let r=await b.getAccessToken(),t=I(j,u);if(!r||!t||l===null)return n("User must be authenticated and have a Privy wallet before it can be recovered");try{x({eventName:"embedded_wallet_recovery_started",payload:{walletAddress:t.address}}),await(i==null?void 0:i.recover({accessToken:r,entropyId:u,entropyIdVerifier:P,recoveryPassword:l})),d(""),g?k(g):v({shouldCallAuthOnSuccess:!1}),h==null||h(t),x({eventName:"embedded_wallet_recovery_completed",payload:{walletAddress:t.address}})}catch(T){O(T)?d("Invalid recovery password, please try again."):d("An error has occurred, please try again.")}finally{w(!1)}},$hideAnimations:!u&&c,children:"Recover your account"})}),e.jsx(s.Watermark,{})]})]})}};let q=p.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,D=p.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`,K=p(V)`
  ${({$hideAnimations:o})=>o&&W`
      && {
        /* Remove animations because the recoverWallet task on the iframe partially
           blocks the renderer, so the animation stutters and doesn't look good */
        transition: none;
      }
    `}
`;export{re as PasswordRecoveryScreen,re as default};
