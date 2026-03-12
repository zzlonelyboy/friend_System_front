<template>
  <van-search
      v-model="searchText"
      show-action
      placeholder="请输入搜索关键词"
      @search="onSearch"
      @cancel="onCancel"
  />
  <van-button
      type="primary"
      size="small"
      icon="plus"
      round
      style="
        position: fixed;
        right: 20px;
        top: 75%;
        z-index: 10
      "
      @click="router.push('/team/add')"
    >
  </van-button>
  <TeamCardList :teamList="teamList">

  </TeamCardList>
</template>

<style scoped>

</style>

<script setup lang="ts">
import {useRouter} from "vue-router";
import {onMounted, ref} from "vue";
import myAxios from "../plugin/myAxios.ts";
import TeamCardList from "../components/TeamCardList.vue";
import type {teamType} from "../assets/team";

const router = useRouter();
let teamListData:teamType[]=[];

const teamList = ref<teamType[]>([]);
const searchText = ref<string>("");

onMounted(async () => {
  await myAxios.post("/api/team/list",{page:1, pageSize:10,}).then(res=>{
    teamListData=res.data.data;
    teamList.value=teamListData;
    console.log(teamList.value);
  }).catch(err=>{
    console.log("获取队伍列表失败");
    console.log(err);
  })
})
const onCancel = () => {
  searchText.value = "";
}
const onSearch=(async ()=> {
  myAxios.post("/api/team/list", {page: 1, pageSize: 10, searchText: searchText.value}).then(res => {
    if (res.data.code == 0) {
      teamListData = res.data.data;
      teamList.value = teamListData;
    }
  }).catch(err => {
        console.log(err)
      }
  )
})
</script>