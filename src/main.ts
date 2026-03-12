import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import { Button,NavBar,Icon,Toast,Tabbar,TabbarItem,Search,TreeSelect,Divider,Tag,Col,Row,Cell, CellGroup,Form, Field,Card} from 'vant'
import 'vant/es/toast/style';
import {createRouter, createWebHashHistory, createWebHistory} from 'vue-router'
import routes from './config/routes'


const app = createApp(App)
app.use(Button)
app.use(NavBar)
app.use(Icon)
app.use(Toast)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Search)
app.use(TreeSelect)
app.use(Divider)
app.use(Tag)
app.use(Col)
app.use(Row)
app.use(Cell)
app.use(CellGroup)
app.use(Form)
app.use(Field)
app.use(Card)
const router = createRouter({
    // history: createMemoryHistory(),
    // history: createWebHashHistory(),
    history:createWebHistory(),
    routes,
})
app.use(router)
//需要先use再mount
app.mount('#app')
