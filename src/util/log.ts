import * as log4js from 'log4js';

/** dateFile 不限制历史日志文件数量（streamroller 未配置时默认仅保留约 1 天） */
const dateFileOpts = {
    maxLogSize: 5524288,
    alwaysIncludePattern: true,
    numBackups: Number.MAX_SAFE_INTEGER - 2,
} as const

log4js.configure({
    appenders: {  
        default:{type: 'dateFile', filename: '../log/request/log', pattern: '-yyyy-MM-dd.log', ...dateFileOpts},
        api:{type: 'dateFile', filename: '../log/api/log', pattern: '-yyyy-MM-dd.log', ...dateFileOpts},
        yunwei:{type: 'dateFile', filename: '../log/yunwei/log', pattern: '-yyyy-MM-dd.log', ...dateFileOpts},
        his: {type: 'dateFile', filename: '../log/his/log', pattern: '-yyyy-MM-dd.log', ...dateFileOpts},
        wechat:{type: 'dateFile', filename: '../log/wechat/log', pattern: '-yyyy-MM-dd.log', ...dateFileOpts},
        error: {type: 'dateFile', filename: '../log/error/log', pattern: '-yyyy-MM-dd.log', ...dateFileOpts},
    }, 
    categories: {    
        default: {
            appenders: ['default'],
            level: 'all',
        },
        api:{
            appenders:['api'],
            level:'all'
        },
        yunwei:{
            appenders:['yunwei'],
            level:'all'
        },
        his:{
            appenders: ['his'],
            level: 'all',
        },
        wechat:{
            appenders: ['wechat'],
            level: 'all',
        },
        error:{
            appenders:['error'],
            level:'all'
        }
    }
})

function uselogsdefault(type:string,req:any){
    let info = JSON.stringify(req)
    let logger = log4js.getLogger('default')
    logger.info(type+info)
}
function uselogsapi(type:string,req:any){
    let info = JSON.stringify(req)
    let logger = log4js.getLogger('api')
    logger.info(type+info)
    
}
function uselogsyunwei(type:string,req:any){
    let info = JSON.stringify(req)
    let logger = log4js.getLogger('yunwei')
    logger.info(type+info)
}
function uselogshis(type:string,req:any){
    let info = JSON.stringify(req)
    let logger = log4js.getLogger('his')
    logger.info(type+info)
}
function uselogswechat(type:string,req:any){
    let info = JSON.stringify(req)
    let logger = log4js.getLogger('wechat')
    logger.info(type+info)
}
function uselogserror(type:string,req:string){
    let logger = log4js.getLogger('error')
    logger.info(type+req)
}



export default {uselogsdefault,uselogsapi,uselogsyunwei,uselogshis,uselogswechat,uselogserror}