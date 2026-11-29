import{d3 as d,d6 as e,dj as p,d7 as t}from"./index-Bm09Q1sT.js";import{b as m}from"./ModalHeader-DwjVHxNn-M3imyAgi.js";import{C as x}from"./check-CvwdgJrt.js";import{C as f}from"./copy-Zm7S7sbC.js";const v=({address:r,showCopyIcon:i,url:n,className:l})=>{let[s,a]=d.useState(!1);function c(o){o.stopPropagation(),navigator.clipboard.writeText(r).then((()=>a(!0))).catch(console.error)}return d.useEffect((()=>{if(s){let o=setTimeout((()=>a(!1)),3e3);return()=>clearTimeout(o)}}),[s]),e.jsxs(h,n?{children:[e.jsx(j,{title:r,className:l,href:`${n}/address/${r}`,target:"_blank",children:p(r)}),i&&e.jsx(m,{onClick:c,size:"sm",style:{gap:"0.375rem"},children:e.jsxs(e.Fragment,s?{children:["Copied",e.jsx(x,{size:16})]}:{children:["Copy",e.jsx(f,{size:16})]})})]}:{children:[e.jsx(g,{title:r,className:l,children:p(r)}),i&&e.jsx(m,{onClick:c,size:"sm",style:{gap:"0.375rem",fontSize:"14px"},children:e.jsxs(e.Fragment,s?{children:["Copied",e.jsx(x,{size:14})]}:{children:["Copy",e.jsx(f,{size:14})]})})]})};let h=t.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`,g=t.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`,j=t.a`
  font-size: 14px;
  color: var(--privy-color-foreground);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;export{v as p};
