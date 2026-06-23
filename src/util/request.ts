import axios from 'axios'
import { HttpsProxyAgent } from 'https-proxy-agent';
// 请求超时时间
axios.defaults.timeout = 100000;

// post请求头
// axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
// axios.defaults.headers.post['Content-Type'] = 'application/json;character=utf-8';

axios.interceptors.request.use(
    config => {
        // config.headers.Authorization = sessionStorage.getItem('token')
        // 每次发送请求之前判断是否存在token，如果存在，则统一在http请求的header都加上token，不用每次请求都手动添加了
        // 即使本地存在token，也有可能token是过期的，所以在响应拦截器中要对返回状态进行判断
        // const token = store.state.token;
        // token && (config.headers.Authorization = token);
        return config;
    },
    error => {
        return Promise.resolve(error);
    })

// 响应拦截器
axios.interceptors.response.use(
    response => {
        return Promise.resolve(response);
    },
    // 服务器状态码不是200的情况    
    error => {
        return Promise.resolve(error.response);
    }
);
export const axiosGetPay = (url: string, headers: any, params: Object): Promise<any> => {
    return new Promise((resolve, reject) => {
        return axios({
            url: url,
            method: 'get',
            headers: headers,
            params: params,
            proxy:false,
            httpsAgent:new HttpsProxyAgent(`http://172.16.6.10:443`)
        }).then(res => {
            resolve(res.data)
        }).catch(err => {
            resolve(err)
        })
    })
}


export const axiosPostPay = (url: string, headers: any, params: Object): Promise<any> => {
    return new Promise((resolve, reject) => {
        return axios({
            url: url,
            method: 'post',
            headers: headers,
            data: params,
            proxy:false,
            httpsAgent:new HttpsProxyAgent(`http://172.16.6.10:443`)
        }).then(res => {
            resolve(res.data)
        }).catch(err => {
            resolve(err)
        })
    })
}

export const axiosGet = (url: string, headers: any, params: Object) => {
    return new Promise((resolve, reject) => {
        return axios({
            url: url,
            method: 'get',
            headers: headers,
            params: params
        }).then(res => {
            resolve(res.data)
        }).catch(err => {
            resolve(err)
        })
    })

}
export const axiosPost = (url: string, headers: any, params: Object): Promise<any> => {
    return new Promise((resolve, reject) => {
        return axios({
            url: url,
            method: 'post',
            headers: headers,
            httpsAgent: new (require('https').Agent)({
                rejectUnauthorized: false // 忽略自签名证书错误
            }),
            data: params
        }).then(res => {
            resolve(res.data)
        }).catch(err => {
            resolve(err)
        })
    })

}

