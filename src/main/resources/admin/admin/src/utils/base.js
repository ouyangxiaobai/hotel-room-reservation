const base = {
    get() {
                return {
            url : "http://localhost:8080/springbootj470j/",
            name: "springbootj470j",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/springbootj470j/front/index.html'
        };
            },
    getProjectName(){
        return {
            projectName: "酒店预订平台网"
        } 
    }
}
export default base
