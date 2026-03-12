import Index from "../pages/Index.vue";
import Team from "../pages/Team.vue";
import User from "../pages/User.vue";
// import {Search} from "vant";
import SearchPage from "../pages/SearchPage.vue";
import UserEdit from "../pages/UserEdit.vue";
import SearchResult from "../pages/SearchResult.vue";
import Login from "../pages/Login.vue";
import TeamAdd from "../pages/TeamAdd.vue";
import TeamEdit from "../pages/TeamEdit.vue";
const routes = [
    { path: '/',titile:"主页",component: Index },
    { path: '/team',titile:"队伍列表", component: Team },
    { path: '/user',titile:"用户列表", component: User },
    { path: '/searchPage',titile:"搜索",component: SearchPage },
    { path: '/user/edit',titile:"个人主页",component: UserEdit },
    { path: '/searchResult',titile:"搜索结果",component: SearchResult },
    { path: '/login',titile:"登录",component: Login },
    { path: '/team/add',titile:"新增队伍",component: TeamAdd },
    { path: '/team/edit',titile:"编辑队伍",component: TeamEdit },
]

export default routes;
