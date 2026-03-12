<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="edit.teamName"
          name="teamName"
          label="队伍名"
          placeholder="队伍名"
          :rules="[{ required: true, message: '请填写队伍名' }]"
      />
      <van-field
          v-model="edit.description"
          name="description"
          label="队伍描述"
          placeholder="发布队伍描述"
          :rules="[{ required: true, message: '发布队伍描述' }]"
      />

      <van-field name="stepper" label="最大人数">
        <template #input>
          <van-stepper v-model="edit.maxNum"  max="10" min="3"/>
        </template>
      </van-field>

      <van-field name="radio" label="队伍状态">
        <template #input>
          <van-radio-group v-model="edit.status" direction="horizontal">
            <van-radio name="0">公开</van-radio>
            <van-radio name="1">私有</van-radio>
            <van-radio name="2">加密</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field  v-if='Number(edit.status)===2'
                  v-model="edit.password"
                  type="password"
                  name="password"
                  label="密码"
                  placeholder="密码"
                  :rules="[{ required: true, message: '请填写密码' }]"
      />
      <van-field
          is-link
          readonly
          name="datetimePicker"
          label="过期时间"
          :placeholder="edit.expireTime ?? '点击选择过期时间'"
          @click="showPicker= true"
      />
      <van-picker-group
          v-show="showPicker"
          title="预约日期"
          :tabs="['选择日期', '选择时间']"
          @confirm="pickDateTime"
          @cancel="showPicker= false"
      >
        <van-date-picker
            v-model="expireDate"
            :min-date="minDate"
        />
        <van-time-picker v-model="expireTime" :min-hour="minDate.getHours()" :min-minute="minDate.getMinutes()" />
      </van-picker-group >
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit" @submit="onSubmit">
        提交
      </van-button>
    </div>
  </van-form>
  <van-tabs swipeable>
    <van-tab title="队员管理">
      <van-card
          v-for="user in userList"
          :desc="user.userProfile"
          :title="user.username"
          :thumb="user.avatarUrl"
      >
        <template #tags>
          <van-tag plain type="primary" v-for="tag in user.tags" style="margin: 5px">{{tag}}</van-tag>
        </template>
        <template #footer>
          <van-button size="mini" @click="kickOut(user.id,edit.id)">踢出队伍</van-button>
        </template>
      </van-card>
    </van-tab>
  </van-tabs>
</template>

<script setup lang="ts">
import {onMounted, ref} from 'vue'
import {useRoute, useRouter} from "vue-router";
import myAxios from "../plugin/myAxios.ts";
import {showToast} from "vant";
import TeamCardListManage from "../components/TeamCardListManage.vue";
import type {userType} from "../assets/user";
import Team from "./Team.vue";
const showPicker = ref(false);
const minDate = ref(new Date());
// const router=useRouter();
const route=useRoute()
const expireDate= ref();
const expireTime= ref();
const expireTimeShow=ref();
const router = useRouter()
const userList =ref();

const edit=ref({
  id:route.query.id,
})

onMounted(async ()=>{
  let res=await myAxios.post("/api/team/list",{id:route.query.id});
  edit.value.id=route.query.id;
  edit.value.teamName=res.data.data[0].teamName;
  edit.value.description=res.data.data[0].description;
  edit.value.maxNum=res.data.data[0].maxNum;
  edit.value.status=res.data.data[0].status;
  edit.value.password="";
  edit.value.expireTime=res.data.data[0].expireTime;
  setPickerFromExpireTime(edit.value.expireTime);
  if(res.data.code==0){
    let userListData=res.data.data[0].userList;
    userListData.forEach((user:userType)=>{
      user.tags=JSON.parse(String(user.tags));
    })
    userList.value=userListData
  }else{
    showToast("获取队员列表失败")
  }
})

const setPickerFromExpireTime=(expireTimeStr:string)=> {
  if (!expireTimeStr) return;

  // "2026-10-12 0:00:00"
  const [datePart, timePart] = expireTimeStr.trim().split(' ');
  if (!datePart || !timePart) return;

  const [year, month, day] = datePart.split('-');
  const [hour, minute] = timePart.split(':');

  // 注意：有些日期/时间选择器要求是字符串，有些要求数字
  expireDate.value = [year, month, day];                 // 例如 ["2026","10","12"]
  expireTime.value = [hour.padStart(2,'0'), minute.padStart(2,'0')]; // ["00","00"]
}


const pickDateTime = () => {
  const [year, month, day] = expireDate.value;
  const [hour, minute] = expireTime.value;
  //2026-10-12 0:00:00
  // addRequest.value.expireTime = date.toISOString(); // 标准字符串
  showPicker.value = false;
  expireTimeShow.value = year+"-"+month+"-"+day+" "+hour+":"+minute+":"+"00";
  edit.value.expireTime=expireTimeShow.value;
  console.log('expireTime:', edit.value.expireTime);
};


const onSubmit= async ()=>{
  const res = await myAxios.post("/api/team/update",edit.value)
  if(res.data.code==0){
    showToast("更新成功")
    router.back()
  }else{
    console.log("更新失败:",res.data.message)
  }
}

const kickOut= async (userId:number,TeamId:number)=>{
  const res = await myAxios.post("/api/team/manageTeam",{teamId:TeamId,userId:userId,operate: 0})
  if(res.data.code==0){
    showToast("踢出成功")
    let res2=await myAxios.post("/api/team/list",{id:route.query.id})
    if(res2.data.code==0){
      let userListData=res2.data.data[0].userList;
      userListData.forEach((user:userType)=>{
        user.tags=JSON.parse(String(user.tags));
      })
      userList.value=userListData
    }
  }else{
    console.log("踢出失败",res.data.message)
  }
}
</script>
<style scoped>

</style>
