<template>
  <van-card
      v-for="team in teamList"
      :key="team.id"
      :desc="team.description"
      :title="team.teamName"
      thumb="https://tse3-mm.cn.bing.net/th/id/OIP-C.Ou4SwbWOp50QdrFQNXnOIAHaK0?w=115&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
  >
    <template #tag>
      <van-tag mark type="primary" v-if="team.status===0">公开</van-tag>
      <van-tag mark type="primary" v-else-if="team.status===1">私有</van-tag>
      <van-tag mark type="primary" v-else>加密</van-tag>
    </template>

    <template #tags>
      <van-tag plain type="primary" v-for="user in team.userList" :key="user.id" style="margin: 3px">
        {{ user.username }}
      </van-tag>
    </template>

    <template #price> 最大人数{{ team.maxNum }} </template>

    <template #num>
      <van-button size="mini" v-if="team.createUser.id===user.id" @click="toTeamEdit(team)">管理队伍</van-button>
      <van-button size="mini" @click="withdrawTeam(team.id)">退出队伍</van-button>
      <van-button plain type="danger" size="mini" v-if="team.createUser.id===user.id" @click="toTeamEdit(team)">解散队伍</van-button>
    </template>
  </van-card>

</template>

<script setup lang="ts">

import { ref } from "vue";
import type { teamType } from "../assets/team";
import {useRouter} from "vue-router";
import type {userType} from "../assets/user";
import myAxios from "../plugin/myAxios.ts";
const { user, teamList } = defineProps<{
  user: userType;
  teamList: teamType[];
}>();
const selectedTeamId = ref<number | null>(null);
const router = useRouter();
const toTeamEdit = (team: teamType) => {
  router.push({
    path:'/team/edit',
    query:{
      id:team.id,
      // teamName:team.teamName,
      // maxNum:team.maxNum,
      // status:team.status,
      // description:team.description,
      // expireTime:team.expireTime,
    }
  })
}

const withdrawTeam = (id:number) => {
  myAxios.post("/api/team/withDraw", {
    teamId: id,
  })
}
console.log("team1:",teamList)
console.log("user1:",user)


</script>
