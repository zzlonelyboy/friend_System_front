<script setup lang="ts">
import {ref} from "vue";
  import myAxios from "../plugin/myAxios.ts";
  import {showFailToast, showSuccessToast} from "vant";
  import type {userType} from "../assets/user";
  let userListData:userType[]=[];
  let userList = ref<userType[]>([])
  let loading = ref(false);
  let currentPage = ref(1);
  let pageSize = 10;
  let finished = ref(false);
  function onload() {
    //todo:此处暂时固定，后续优化
    if (loading.value || finished.value) return;
    loading.value = true;
    myAxios.get("/api/user/recommendUser", {
      //返回的tagList是序列化后的字符串，在此处进行反序列化
      params: {
        page:currentPage.value,
        pageSize:pageSize,
      }
    }).then((res) => {
          console.log("recommendUser Success")
          currentPage.value=currentPage.value+1;
          // showSuccessToast("查询成功")
          userListData=res.data?.data;
          if(userListData.length > 0){
            userListData.forEach((user:userType) => {
              user.tags=JSON.parse(String(user.tags));
            })
            userList.value=userList.value.concat(userListData);
          }
          if(userListData.length < pageSize){
            finished.value = true;
          }
          console.log("page:"+currentPage.value)
        }
    ).catch((error) => {
      console.log(error)
      showFailToast("查询失败")
    }).finally(()=>{
      loading.value = false;
    })
  }
</script>

<template>
  <van-list :loading="loading" :finished="finished" @load="onload">
  <van-card
      v-for=" user in userList"
      :desc="String(user.userProfile)"
      :title="user.username"
      :thumb="user.avatarUrl"
  >
    <template #tags>
      <van-tag plain type="primary" v-for="tag in user.tags" style="margin: 5px">{{tag}}</van-tag>
    </template>
    <template #footer>
      <van-button size="mini">联系我</van-button>
    </template>
  </van-card>
  </van-list>
  <van-empty v-if="!userList || userList.length < 1" description="搜索结果为空" />
</template>

<style scoped>

</style>