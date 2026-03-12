<template>
  <van-nav-bar :title="title"  left-arrow  @click-left="onClickLeft" @click-right="onClickRight">
      <template #right>
        <van-icon name="search" size="18"/>
      </template>
  </van-nav-bar>
  <div id="content" style="padding-bottom: 80px">
    <router-view/>
<!--    <template v-if="active === 'index'">-->
<!--      <Index/>-->
<!--    </template>-->
<!--    <template v-if="active === 'team'">-->
<!--      <Team/>-->
<!--    </template>-->
  </div>
<!--  <van-tabbar  route v-model="active" @change="onChange">-->
  <van-tabbar  route @change="onChange">
    <van-tabbar-item to="/" icon="home-o" name="index">主页</van-tabbar-item>
    <van-tabbar-item to="/team" icon="cluster" name="team">团队</van-tabbar-item>
    <van-tabbar-item to='/user' icon="friends-o" name="user">个人</van-tabbar-item>
  </van-tabbar>
</template>
<script setup lang="ts">
  import {ref} from "vue";
  import {showToast} from "vant";
  import {useRouter} from "vue-router";
  import routes from "../config/routes.ts";
  const Default_Text="伙伴系统"
  let title =ref(Default_Text);
  // import Index from "../../pages/Index.vue";
  // import Team from "../../pages/Team.vue";
  const router = useRouter()
  const onClickLeft = () => {
    router.go(-1);
  };
  const onClickRight = () => {
    router.push("/searchPage");

  };
  /**
   * const result = 数组.find((当前元素, 索引, 原数组) => {
   *   // 条件判断逻辑
   *   return 布尔值; // 返回true时，find()立即返回当前元素；否则继续遍历
   * });
   * */
  router.beforeEach((to, from) => {
    const route=routes.find((route)=>{return route.path===to.path});
    title.value=route?.titile ??Default_Text;
  })
  // const active = ref(0);
  // const onChange = (index:any) => showToast(`标签 ${index}`);
</script>

<style scoped>

</style>
