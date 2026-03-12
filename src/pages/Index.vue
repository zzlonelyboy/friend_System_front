<template>
  <UserCardList ></UserCardList>
</template>
<script setup lang="ts">
// import {ref} from "vue";
// import myAxios from "../plugin/myAxios.ts";
// import type {userType} from "../assets/user";
// import {showFailToast, showSuccessToast} from "vant";
import UserCardList from "../components/UserCardList.vue";
// let userListData:userType[]=[];
// const loading = ref(true);
// const currentPage = ref(1);

// onMounted(() => {
//   loading.value = true;
//   console.log(loading.value);
//   //todo:此处暂时固定，后续优化
//   myAxios.get("/api/user/recommendUser", {
//     //返回的tagList是序列化后的字符串，在此处进行反序列化
//     params: {
//       page:1,
//       pageSize:10,
//     }
//   }).then((res) => {
//         console.log("recommendUser Success")
//         showSuccessToast("查询成功")
//         userListData=res.data?.data;
//         if(userListData.length > 0){
//           userListData.forEach((user:userType) => {
//             user.tags=JSON.parse(String(user.tags));
//           })
//           userList.value=userListData;
//           loading.value = false;
//           console.log(loading.value);
//         }
//       }
//   ).catch((error) => {
//     console.log(error)
//     showFailToast("查询失败")
//   })
// })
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