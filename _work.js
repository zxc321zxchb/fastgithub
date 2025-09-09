// export default {
//   async fetch(request, env) {
//     const _url = new URL(request.url);
//     // _url.hostname = _url.pathname.startsWith("/gh/") ? "cdn.jsdelivr.net" : "www.baidu.com";
//     _url.hostname = "cdn.jsdelivr.net";
//     const req = new Request(_url, request);
//     return fetch(req);
//   },
// };



addEventListener(
  "fetch",event => {
     let url=new URL(event.request.url);
     url.hostname="cdn.jsdelivr.net";  //你需要反代的域名
     let request=new Request(url,event.request);
     event. respondWith(
       fetch(request)
     )
  }
)
