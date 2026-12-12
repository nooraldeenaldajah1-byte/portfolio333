export const toast=(m:string)=>window.dispatchEvent(new CustomEvent('toast',{detail:m}));
