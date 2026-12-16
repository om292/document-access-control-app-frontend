const BASE=(import.meta.env.VITE_API_BASE_URL||'http://localhost:8080').replace(/\/$/,'');
export const routes={csrf:'/api/auth/csrf',login:'/api/auth/login',register:'/api/auth/register',me:'/api/auth/me',logout:'/api/auth/logout',documents:'/api/documents',adminDocuments:'/api/admin/documents',requests:'/api/admin/access-requests'};
let csrf='';
const cookie=n=>document.cookie.split('; ').find(x=>x.startsWith(n+'='))?.split('=').slice(1).join('')||'';
async function token(){await fetch(BASE+routes.csrf,{credentials:'include'}).catch(()=>{});csrf=decodeURIComponent(cookie('XSRF-TOKEN'));}
export async function api(path,opt={}){let method=(opt.method||'GET').toUpperCase(),headers=new Headers(opt.headers||{});if(opt.body&&!(opt.body instanceof FormData))headers.set('Content-Type','application/json');if(!['GET','HEAD','OPTIONS'].includes(method)){if(!csrf)await token();if(csrf)headers.set('X-XSRF-TOKEN',csrf)}const res=await fetch(BASE+path,{...opt,method,headers,credentials:'include'});const ct=res.headers.get('content-type')||'';const data=ct.includes('json')?await res.json().catch(()=>null):await res.text();if(!res.ok)throw Error(data?.message||data?.error||`HTTP ${res.status}`);return data;}
export async function signIn(email,password){await token();return api(routes.login,{method:'POST',body:JSON.stringify({email,password})})}
export async function signUp(name,email,password){await token();return api(routes.register,{method:'POST',body:JSON.stringify({name,email,password})})}
