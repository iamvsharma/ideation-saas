import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{B as r}from"./button-BDOShT72.js";import{r as u}from"./index-CcqwZOYG.js";import"./index-4EaCADNP.js";import"./_commonjsHelpers-Cpj98o6Y.js";const q={title:"Components/Button",component:r,argTypes:{variant:{control:"select",options:["primary","secondary","danger","ghost"]},size:{control:"select",options:["small","medium","large"]},disabled:{control:"boolean"},loading:{control:"boolean"}}},s={args:{children:"Button Label",variant:"primary",size:"medium"}},a={render:()=>e.jsxs("div",{className:"flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl",children:[e.jsx(r,{variant:"primary",children:"Primary"}),e.jsx(r,{variant:"secondary",children:"Secondary"}),e.jsx(r,{variant:"danger",children:"Danger"}),e.jsx(r,{variant:"ghost",children:"Ghost"})]})},t={render:()=>e.jsxs("div",{className:"flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl",children:[e.jsx(r,{size:"small",children:"Small"}),e.jsx(r,{size:"medium",children:"Medium"}),e.jsx(r,{size:"large",children:"Large"})]})},n={render:()=>e.jsxs("div",{className:"flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl",children:[e.jsx(r,{disabled:!0,children:"Disabled State"}),e.jsx(r,{loading:!0,children:"Loading State"}),e.jsx(r,{variant:"secondary",loading:!0,children:"Secondary Loading"})]})},o={render:()=>e.jsx("div",{className:"flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl",children:e.jsx(r,{asChild:!0,variant:"secondary",children:e.jsx("a",{href:"https://google.com",target:"_blank",rel:"noopener noreferrer",children:"Rendered as Link Element (a tag)"})})})},c={render:()=>e.jsxs("div",{className:"flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl",children:[e.jsx(r,{success:!0,variant:"primary",children:"Primary Success"}),e.jsx(r,{success:!0,variant:"secondary",children:"Secondary Success"}),e.jsx(r,{success:!0,variant:"danger",children:"Danger Success"}),e.jsx(r,{success:!0,variant:"ghost",children:"Ghost Success"})]})},i={render:()=>{const I=()=>{const[T,l]=u.useState(!1),[G,d]=u.useState(!1),M=()=>{l(!0),d(!1),setTimeout(()=>{l(!1),d(!0),setTimeout(()=>{d(!1)},2e3)},1e3)};return e.jsx(r,{loading:T,success:G,onClick:M,variant:"primary",children:"Click to Submit"})};return e.jsxs("div",{className:"flex flex-col gap-4 items-center p-8 bg-gray-50 rounded-xl",children:[e.jsx("p",{className:"text-sm text-gray-500 font-medium",children:"Click the button below to trigger: Loading (1s) -> Success (2s) -> Idle"}),e.jsx(I,{})]})}};var m,g,p;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: "Button Label",
    variant: "primary",
    size: "medium"
  }
}`,...(p=(g=s.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var x,h,S;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
}`,...(S=(h=a.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var f,v,y;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
}`,...(y=(v=t.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var B,b,j;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button disabled>Disabled State</Button>
      <Button loading>Loading State</Button>
      <Button variant="secondary" loading>Secondary Loading</Button>
    </div>
}`,...(j=(b=n.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};var L,w,N;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button asChild variant="secondary">
        <a href="https://google.com" target="_blank" rel="noopener noreferrer">
          Rendered as Link Element (a tag)
        </a>
      </Button>
    </div>
}`,...(N=(w=o.parameters)==null?void 0:w.docs)==null?void 0:N.source}}};var k,C,z;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
      <Button success variant="primary">Primary Success</Button>
      <Button success variant="secondary">Secondary Success</Button>
      <Button success variant="danger">Danger Success</Button>
      <Button success variant="ghost">Ghost Success</Button>
    </div>
}`,...(z=(C=c.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var D,P,E;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => {
    const InteractiveButton = () => {
      const [loading, setLoading] = useState(false);
      const [success, setSuccess] = useState(false);
      const handleClick = () => {
        setLoading(true);
        setSuccess(false);
        setTimeout(() => {
          setLoading(false);
          setSuccess(true);
          setTimeout(() => {
            setSuccess(false);
          }, 2000);
        }, 1000);
      };
      return <Button loading={loading} success={success} onClick={handleClick} variant="primary">
          Click to Submit
        </Button>;
    };
    return <div className="flex flex-col gap-4 items-center p-8 bg-gray-50 rounded-xl">
        <p className="text-sm text-gray-500 font-medium">
          {"Click the button below to trigger: Loading (1s) -> Success (2s) -> Idle"}
        </p>
        <InteractiveButton />
      </div>;
  }
}`,...(E=(P=i.parameters)==null?void 0:P.docs)==null?void 0:E.source}}};const A=["Default","Variants","Sizes","States","Polymorphic","SuccessStates","SuccessMorphFlow"];export{s as Default,o as Polymorphic,t as Sizes,n as States,i as SuccessMorphFlow,c as SuccessStates,a as Variants,A as __namedExportsOrder,q as default};
