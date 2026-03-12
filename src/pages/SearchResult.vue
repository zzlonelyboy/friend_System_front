<template>
<!--  <van-card-->
<!--      v-for="user in userList"-->
<!--      :desc="user.userProfile"-->
<!--      :title="user.username"-->
<!--      :thumb="user.avatarUrl"-->
<!--  >-->
<!--    <template #tags>-->
<!--      <van-tag plain type="primary" v-for="tag in user.tags" style="margin: 5px">{{tag}}</van-tag>-->
<!--    </template>-->
<!--    <template #footer>-->
<!--      <van-button size="mini">联系我</van-button>-->
<!--    </template>-->
<!--  </van-card>-->
  <UserCardList :userList="userList"></UserCardList>
  <van-empty v-if="!userList || userList.length < 1" description="搜索结果为空" />
</template>
<script setup lang="ts">
import {onBeforeMount,ref} from "vue";
import {useRoute} from "vue-router";
import qs from 'qs';
import myAxios from "../plugin/myAxios.ts";
import type {userType} from "../assets/user";
import UserCardList from "../components/UserCardList.vue";
  const route = useRoute();
  const {tags} = route.query;
let userListData:userType[]=[];
const userList = ref<userType[]>([]);

onBeforeMount(() => {
    myAxios.get("/api/user/search/tag", {
      params: {
        tagNameList: tags
      },
      //返回的tagList是序列化后的字符串，在此处进行反序列化
      paramsSerializer: {
        serialize: params => qs.stringify(params, {indices: false}),
      }
    }).then((res) => {
          console.log(res)
          userListData=res.data?.data;
          if(userListData.length > 0){
            userListData.forEach((user:userType) => {
              user.tags=JSON.parse(String(user.tags));
            })
            userList.value=userListData;
          }
          console.log(userListData)
    }
    ).catch((error) => {
      console.log(error)
      // console.log("请求失败")
    })
  })
  // const mockUser = ref({
  //   id: 3333,
  //   username: '愚人',
  //   userAccount: 'yuren',
  //   profile: '一个呆子',
  //   gender: 0,
  //   phone: '123456789101',
  //   email: 'shayu-yusha@qq.com',
  //   planetCode: '931',
  //   avatarUrl: 'https://b.yzcdn.cn/vant/dark-theme.svg',
  //   tags: ['java', 'emo', '打工中', 'emo', '打工中'],
  //   createTime: new Date(),
  // })
</script>
<style scoped>

</style>