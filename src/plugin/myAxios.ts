import axios from 'axios';

const myAxios = axios.create({
    baseURL: 'http://localhost:8080/',
    withCredentials: true,
})
// Add a request interceptor
myAxios.interceptors.request.use(function (config) {
    // Do something before request is sent
        console.log("请求发送了",config)
        return config;
    }, function (error) {
        // Do something with request error
        return Promise.reject(error);
    },
    // { synchronous: true, runWhen: () => /* This function returns true */}
);

// Add a response interceptor
myAxios.interceptors.response.use(function onFulfilled(response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    // console.log("回复收到了",response)
    if(response?.data?.code===40002){
        const redirect = window.location.href;
        window.location.href=`/login?redirect=${redirect}`;
        return response.data;
    }
    return response;
}, function onRejected(error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
});

export default myAxios;