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
      <van-button @click="onClickJoin(team)">加入队伍</van-button>
    </template>
  </van-card>

  <van-dialog
      v-model:show="showDialog"
      title="请输入队伍密码"
      show-cancel-button
      @confirm="doJoinEncrypted"
      @cancel="resetJoinState"
      @closed="resetJoinState"
  >
    <van-cell-group inset>
      <van-field
          v-model="joinPassword"
          type="password"
          label="密码"
          placeholder="请输入密码"
          autocomplete="off"
      />
    </van-cell-group>
  </van-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { showToast } from "vant";
import myAxios from "../plugin/myAxios";
import type { teamType } from "../assets/team";
import {useRouter} from "vue-router";
const { teamList } = defineProps<{ teamList: teamType[] }>();
const showDialog = ref(false);
const joinPassword = ref("");
const selectedTeamId = ref<number | null>(null);
const router = useRouter();
const resetJoinState = () => {
  joinPassword.value = "";
  selectedTeamId.value = null;
};

const onClickJoin = async (team: teamType) => {
  if (team.status === 2) {
    selectedTeamId.value = team.id;
    showDialog.value = true;
    return;
  }

  // 公开/私有：是否允许加入由后端判断（私有通常需要邀请/审批）
  const res = await myAxios.post("/api/team/join", { teamId: team.id });
  if (res.data.code === 0) {
    showToast("加入成功");
    await router.replace({ path: router.currentRoute.value.fullPath });
  } else {
    showToast(res.data.description || "加入失败");
  }
};

const doJoinEncrypted = async () => {
  if (!selectedTeamId.value) {
    showToast("队伍信息异常，请重试");
    return;
  }
  if (!joinPassword.value?.trim()) {
    showToast("请输入密码");
    return;
  }

  const res = await myAxios.post("/api/team/join", {
    teamId: selectedTeamId.value,
    password: joinPassword.value,
  });

  if (res.data.code === 0) {
    showToast("加入成功");
    showDialog.value = false;
    resetJoinState();
    await router.replace({ path: router.currentRoute.value.fullPath });
  } else {
    showToast(res.data.description || "加入失败");
    // 失败时一般不自动关闭弹框，方便用户重试
  }
};
</script>
