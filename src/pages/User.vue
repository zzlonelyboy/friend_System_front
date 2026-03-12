<template>
  <van-cell-group inset v-if="user">
    <van-cell is-link @click='toEdit("username","昵称",user.username)' title="昵称" :value="user.username" />
    <van-cell is-link @click='toEdit("userAccount","账户",user.userAccount)' title="账户" :value="user.userAccount" />
    <van-cell is-link @click='toEdit("avatarUrl","头像",user.avatarUrl)' title="头像" >
      <img style="height:50px " :src="user.avatarUrl" alt="头像"/>
    </van-cell>
    <van-cell is-link @click='toEdit("gender","性别",user.gender)' title="性别" :value="user.gender" />
    <van-cell is-link title="号码"  @click='toEdit("phone","号码",user.phone)' :value="user.phone" />
    <van-cell is-link title="邮箱"  @click='toEdit("email","邮箱",user.email)' :value="user.email" />
    <van-cell title="创建日期" :value="user.createTime.toString()" />
  </van-cell-group>
  <van-tabs swipeable>
    <van-tab title="我的队伍">
      <TeamCardListManage v-if="user && team" :teamList=team :user="user"></TeamCardListManage>
    </van-tab>
  </van-tabs>
</template>

<script setup lang="ts">
 import {useRouter} from "vue-router";
 import {onBeforeMount, onMounted, ref} from "vue";
 import myAxios from "../plugin/myAxios.ts";
 import {showFailToast} from "vant";
 import TeamCardListManage from "../components/TeamCardListManage.vue";

 // const user={
 //   id: 1,
 //   username: "吴霜降",
 //   userAccount: "Wushuangjiang",
 //   avatarUrl: "https://b.yzcdn.cn/vant/dark-theme.svg",
 //   gender: "男",
 //   phone: "123456789",
 //   email: "1234@qq.com",
 //   createTime: new Date()
 // }
const user=ref()
const team=ref()
onBeforeMount (async() =>{
  let res = await myAxios.get("/api/user/current")
  if(res.data.code == 0){
    user.value = res.data.data
  }
  else{
    showFailToast("获取用户信息失败")
  }
  console.log(user.value);
})
onMounted (async() =>{
  let res = await myAxios.post("/api/team/JoinedTeam")
  if(res.data.code == 0){
    team.value = res.data.data
  }
  else{
    showFailToast("获取加入队伍失败")
  }
  console.log(res)
 })
const router = useRouter()
 const toEdit=(editKey:string,editName:string,currentValue:string) =>{
    router.push({
      path:'/user/edit',
      query:{
        editId:user.value.id,
        editKey:editKey,
        editName:editName,
        currentValue:currentValue
      }
    })
 }

</script>
<style scoped>

</style>
