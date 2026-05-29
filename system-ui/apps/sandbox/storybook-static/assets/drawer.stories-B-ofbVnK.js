import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as p}from"./index-CcqwZOYG.js";import{R as z,b as I,C as k,P as _,a as F,T as P,D as V,O as q}from"./index-BNRVDkSj.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-DdkltLt7.js";import"./index-C5AfGWNI.js";import"./index-4EaCADNP.js";import"./index-gqeJutt4.js";import"./index-BW7cjfF-.js";import"./index-jWWeW9qR.js";const x=z,u=I,H=_,b=k,h=p.forwardRef(({className:s="",...a},r)=>e.jsx(q,{ref:r,className:`fixed inset-0 z-50 bg-[var(--sys-cmp-dialog-overlay-bg,rgba(0,0,0,0.4))] backdrop-blur-[var(--sys-cmp-dialog-overlay-blur,4px)] transition-opacity duration-300 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out ${s}`,...a}));h.displayName="DrawerOverlay";const A={sm:"max-w-md",md:"max-w-xl",lg:"max-w-3xl",xl:"max-w-5xl",full:"max-w-full"},t=p.forwardRef(({className:s="",children:a,size:r="md",...T},S)=>e.jsxs(H,{children:[e.jsx(h,{}),e.jsxs(F,{ref:S,className:`fixed right-0 top-0 bottom-0 z-50 h-full w-full border-l border-[var(--sys-cmp-drawer-border,var(--sys-sem-color-border-primary))] bg-[var(--sys-cmp-drawer-bg,var(--sys-sem-color-bg-primary))] p-[var(--sys-cmp-drawer-padding,var(--sys-sem-space-panel))] shadow-[var(--sys-cmp-drawer-shadow,var(--sys-sem-shadow-flyout))] transition-transform duration-300 ease-in-out data-[state=open]:animate-slide-in data-[state=closed]:animate-slide-out sm:${A[r]} ${s}`,...T,children:[a,e.jsxs(k,{className:"absolute right-4 top-4 rounded-[var(--sys-sem-radius-control-sm)] opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[var(--sys-sem-color-brand-primary)] focus:ring-offset-2 disabled:pointer-events-none",children:[e.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"h-4 w-4",children:[e.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),e.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),e.jsx("span",{className:"sr-only",children:"Close"})]})]})]}));t.displayName="DrawerContent";const n=({className:s="",...a})=>e.jsx("div",{className:`flex flex-col space-y-1.5 text-left border-b border-[var(--sys-cmp-drawer-border,var(--sys-sem-color-border-primary))] pb-4 mb-4 ${s}`,...a});n.displayName="DrawerHeader";const l=({className:s="",...a})=>e.jsx("div",{className:`mt-auto flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 border-t border-[var(--sys-cmp-drawer-border,var(--sys-sem-color-border-primary))] pt-4 ${s}`,...a});l.displayName="DrawerFooter";const o=p.forwardRef(({className:s="",...a},r)=>e.jsx(P,{ref:r,className:`text-lg font-semibold leading-none tracking-tight text-[var(--sys-cmp-dialog-title-text,var(--sys-sem-color-text-primary))] ${s}`,...a}));o.displayName="DrawerTitle";const i=p.forwardRef(({className:s="",...a},r)=>e.jsx(V,{ref:r,className:`text-sm text-[var(--sys-cmp-dialog-description-text,var(--sys-sem-color-text-muted))] ${s}`,...a}));i.displayName="DrawerDescription";h.__docgenInfo={description:"",methods:[],displayName:"DrawerOverlay",props:{className:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}}}};t.__docgenInfo={description:"",methods:[],displayName:"DrawerContent",props:{className:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg" | "xl" | "full"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'},{name:"literal",value:'"xl"'},{name:"literal",value:'"full"'}]},description:"",defaultValue:{value:'"md"',computed:!1}}}};n.__docgenInfo={description:"",methods:[],displayName:"DrawerHeader",props:{className:{defaultValue:{value:'""',computed:!1},required:!1}}};l.__docgenInfo={description:"",methods:[],displayName:"DrawerFooter",props:{className:{defaultValue:{value:'""',computed:!1},required:!1}}};o.__docgenInfo={description:"",methods:[],displayName:"DrawerTitle",props:{className:{defaultValue:{value:'""',computed:!1},required:!1}}};i.__docgenInfo={description:"",methods:[],displayName:"DrawerDescription",props:{className:{defaultValue:{value:'""',computed:!1},required:!1}}};const J={title:"Components/Drawer",component:x},d={render:()=>e.jsx("div",{className:"p-8",children:e.jsxs(x,{children:[e.jsx(u,{asChild:!0,children:e.jsx("button",{className:"px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm",children:"Open Default Drawer"})}),e.jsxs(t,{size:"md",children:[e.jsxs(n,{children:[e.jsx(o,{children:"Contextual Drawer"}),e.jsx(i,{children:"This is a standard slide-out drawer container. Focus is trapped here."})]}),e.jsxs("div",{className:"py-4 space-y-4 text-sm text-gray-600",children:[e.jsx("p",{children:"Drawers are ideal for showing detailed metadata, sub-resource parameters, or nested action configurations side-by-side with list-views."}),e.jsxs("div",{className:"p-4 bg-gray-50 rounded-lg border border-gray-100",children:[e.jsx("span",{className:"font-semibold text-gray-900 block mb-1",children:"Keyboard Interactions:"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1",children:[e.jsxs("li",{children:["Press ",e.jsx("kbd",{className:"px-1 bg-white border rounded shadow-sm text-xs font-mono",children:"Esc"})," to close the drawer."]}),e.jsx("li",{children:"Focus is trapped inside the panel and loops correctly."}),e.jsx("li",{children:"Clicking outside the drawer or the overlay closes it."})]})]})]}),e.jsxs(l,{children:[e.jsx(b,{asChild:!0,children:e.jsx("button",{className:"px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors",children:"Cancel"})}),e.jsx("button",{className:"px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors",children:"Confirm Action"})]})]})]})})},c={render:()=>e.jsx("div",{className:"p-8 flex flex-wrap gap-4",children:["sm","md","lg","xl","full"].map(s=>e.jsxs(x,{children:[e.jsx(u,{asChild:!0,children:e.jsxs("button",{className:"px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors capitalize",children:["Size: ",s]})}),e.jsxs(t,{size:s,children:[e.jsxs(n,{children:[e.jsxs(o,{className:"capitalize",children:["Drawer Size: ",s]}),e.jsx(i,{children:"Testing width scaling boundaries for pluggable responsive layouts."})]}),e.jsxs("div",{className:"py-4 text-sm text-gray-600",children:["This drawer has a width configuration of ",e.jsx("code",{className:"px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono",children:s}),"."]}),e.jsx(l,{children:e.jsx(b,{asChild:!0,children:e.jsx("button",{className:"px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors",children:"Close Drawer"})})})]})]},s))})},m={render:()=>e.jsx("div",{className:"p-8",children:e.jsxs(x,{children:[e.jsx(u,{asChild:!0,children:e.jsxs("button",{className:"px-4 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2",children:[e.jsx("span",{children:"Issue details: LIN-108"}),e.jsx("span",{className:"text-slate-400 text-xs",children:"→"})]})}),e.jsxs(t,{size:"lg",className:"flex flex-col h-full bg-slate-50 border-l border-slate-200",children:[e.jsxs(n,{className:"border-b border-slate-200 bg-white px-6 py-4 mb-0 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-mono text-slate-600",children:"LIN-108"}),e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500"}),e.jsx("span",{className:"text-xs text-slate-500",children:"In Progress"})]}),e.jsx(o,{className:"text-xl font-bold text-slate-900",children:"Implement sequential shortcut matching in primitives"}),e.jsx(i,{className:"text-slate-500",children:"Added in Sprint 12 • Assigned to Vaibhav Sharma"})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Description"}),e.jsxs("p",{className:"text-sm text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-sm",children:["We need to support multi-stroke sequential hotkeys (e.g. ",e.jsx("kbd",{className:"px-1.5 py-0.5 bg-slate-100 border rounded text-xs font-mono",children:"g"})," then ",e.jsx("kbd",{className:"px-1.5 py-0.5 bg-slate-100 border rounded text-xs font-mono",children:"d"}),") to allow users to jump to directories instantly. The delay buffer threshold should be configurable up to 800ms."]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Properties"}),e.jsxs("div",{className:"space-y-2 text-xs",children:[e.jsxs("div",{className:"flex justify-between py-1 border-b border-slate-100",children:[e.jsx("span",{className:"text-slate-500",children:"Assignee"}),e.jsx("span",{className:"font-medium text-slate-800",children:"Vaibhav Sharma"})]}),e.jsxs("div",{className:"flex justify-between py-1 border-b border-slate-100",children:[e.jsx("span",{className:"text-slate-500",children:"Priority"}),e.jsx("span",{className:"font-medium text-slate-800",children:"High"})]}),e.jsxs("div",{className:"flex justify-between py-1",children:[e.jsx("span",{className:"text-slate-500",children:"Estimate"}),e.jsx("span",{className:"font-medium text-slate-800",children:"3 Points"})]})]})]}),e.jsxs("div",{className:"bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Subtasks"}),e.jsxs("div",{className:"space-y-2 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",defaultChecked:!0,className:"rounded text-blue-600 focus:ring-blue-500"}),e.jsx("span",{className:"text-slate-500 line-through",children:"Refactor useKeyboardShortcut hook"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",className:"rounded text-blue-600 focus:ring-blue-500"}),e.jsx("span",{className:"text-slate-700",children:"Add Storybook coverage stories"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",className:"rounded text-blue-600 focus:ring-blue-500"}),e.jsx("span",{className:"text-slate-700",children:"Validate monorepo package bundles"})]})]})]})]})]}),e.jsxs(l,{className:"border-t border-slate-200 bg-white px-6 py-4 mt-0",children:[e.jsx(b,{asChild:!0,children:e.jsx("button",{className:"px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors text-sm",children:"Cancel"})}),e.jsx("button",{className:"px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm",children:"Save & Exit"})]})]})]})})};var g,w,y;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div className="p-8">
      <Drawer>
        <DrawerTrigger asChild>
          <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            Open Default Drawer
          </button>
        </DrawerTrigger>
        <DrawerContent size="md">
          <DrawerHeader>
            <DrawerTitle>Contextual Drawer</DrawerTitle>
            <DrawerDescription>
              This is a standard slide-out drawer container. Focus is trapped here.
            </DrawerDescription>
          </DrawerHeader>
          <div className="py-4 space-y-4 text-sm text-gray-600">
            <p>
              Drawers are ideal for showing detailed metadata, sub-resource parameters,
              or nested action configurations side-by-side with list-views.
            </p>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
              <span className="font-semibold text-gray-900 block mb-1">Keyboard Interactions:</span>
              <ul className="list-disc pl-5 space-y-1">
                <li>Press <kbd className="px-1 bg-white border rounded shadow-sm text-xs font-mono">Esc</kbd> to close the drawer.</li>
                <li>Focus is trapped inside the panel and loops correctly.</li>
                <li>Clicking outside the drawer or the overlay closes it.</li>
              </ul>
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
            </DrawerClose>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Confirm Action
            </button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
}`,...(y=(w=d.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var f,N,v;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="p-8 flex flex-wrap gap-4">
      {(["sm", "md", "lg", "xl", "full"] as const).map(size => <Drawer key={size}>
          <DrawerTrigger asChild>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors capitalize">
              Size: {size}
            </button>
          </DrawerTrigger>
          <DrawerContent size={size}>
            <DrawerHeader>
              <DrawerTitle className="capitalize">Drawer Size: {size}</DrawerTitle>
              <DrawerDescription>
                Testing width scaling boundaries for pluggable responsive layouts.
              </DrawerDescription>
            </DrawerHeader>
            <div className="py-4 text-sm text-gray-600">
              This drawer has a width configuration of <code className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">{size}</code>.
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                  Close Drawer
                </button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>)}
    </div>
}`,...(v=(N=c.parameters)==null?void 0:N.docs)==null?void 0:v.source}}};var j,D,C;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <div className="p-8">
      <Drawer>
        <DrawerTrigger asChild>
          <button className="px-4 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2">
            <span>Issue details: LIN-108</span>
            <span className="text-slate-400 text-xs">→</span>
          </button>
        </DrawerTrigger>
        <DrawerContent size="lg" className="flex flex-col h-full bg-slate-50 border-l border-slate-200">
          <DrawerHeader className="border-b border-slate-200 bg-white px-6 py-4 mb-0 pb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-mono text-slate-600">LIN-108</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-slate-500">In Progress</span>
            </div>
            <DrawerTitle className="text-xl font-bold text-slate-900">Implement sequential shortcut matching in primitives</DrawerTitle>
            <DrawerDescription className="text-slate-500">
              Added in Sprint 12 • Assigned to Vaibhav Sharma
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Description</h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                We need to support multi-stroke sequential hotkeys (e.g. <kbd className="px-1.5 py-0.5 bg-slate-100 border rounded text-xs font-mono">g</kbd> then <kbd className="px-1.5 py-0.5 bg-slate-100 border rounded text-xs font-mono">d</kbd>)
                to allow users to jump to directories instantly. The delay buffer threshold should be configurable up to 800ms.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Properties</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Assignee</span>
                    <span className="font-medium text-slate-800">Vaibhav Sharma</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Priority</span>
                    <span className="font-medium text-slate-800">High</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Estimate</span>
                    <span className="font-medium text-slate-800">3 Points</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Subtasks</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500" />
                    <span className="text-slate-500 line-through">Refactor useKeyboardShortcut hook</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                    <span className="text-slate-700">Add Storybook coverage stories</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                    <span className="text-slate-700">Validate monorepo package bundles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DrawerFooter className="border-t border-slate-200 bg-white px-6 py-4 mt-0">
            <DrawerClose asChild>
              <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors text-sm">
                Cancel
              </button>
            </DrawerClose>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm">
              Save & Exit
            </button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
}`,...(C=(D=m.parameters)==null?void 0:D.docs)==null?void 0:C.source}}};const Q=["Default","Sizes","LinearMetadata"];export{d as Default,m as LinearMetadata,c as Sizes,Q as __namedExportsOrder,J as default};
