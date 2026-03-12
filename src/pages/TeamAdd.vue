<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="addRequest.teamName"
          name="username"
          label="用户名"
          placeholder="用户名"
          :rules="[{ required: true, message: '请填写用户名' }]"
      />
      <van-field
            v-model="addRequest.description"
            name="description"
            label="队伍描述"
            placeholder="发布队伍描述"
            :rules="[{ required: true, message: '发布队伍描述' }]"
      />
      <van-field name="stepper" label="最大人数">
        <template #input>
          <van-stepper v-model="addRequest.maxNum"  max="10" min="3"/>
        </template>
      </van-field>

      <van-field name="radio" label="队伍状态">
        <template #input>
          <van-radio-group v-model="addRequest.status" direction="horizontal">
            <van-radio name="0">公开</van-radio>
            <van-radio name="1">私有</van-radio>
            <van-radio name="2">加密</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field  v-if='Number(addRequest.status)===2'
          v-model="addRequest.password"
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
          :placeholder="expireTimeShow ?? '点击选择过期时间'"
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
        <van-time-picker v-model="expireTime" />
      </van-picker-group >
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit" @submit="onSubmit">
        提交
      </van-button>
    </div>
  </van-form>
</template>
<script setup lang="ts">
import {useRouter} from "vue-router";

const router = useRouter();
import { ref } from 'vue';
import myAxios from "../plugin/myAxios.ts";
import {showSuccessToast} from "vant";
const AddRequestObject={
  "teamName":"",
  "description": "",
  "maxNum": 0,
  "password": "",
  "status": 0,
  "expireTime":""
}
const expireTimeShow=ref("")
let addRequest=ref({...AddRequestObject});
const expireDate=ref([]);
const expireTime= ref([]);
const showPicker = ref(false);
const minDate = new Date();
const pickDateTime = () => {
  const [year, month, day] = expireDate.value;
  const [hour, minute] = expireTime.value;
  //2026-10-12 0:00:00
  // addRequest.value.expireTime = date.toISOString(); // 标准字符串
  showPicker.value = false;
  expireTimeShow.value = year+"-"+month+"-"+day+" "+hour+":"+minute+":"+"00";
  addRequest.value.expireTime=expireTimeShow.value;
  console.log('expireTime:', addRequest.value.expireTime);
};

const onSubmit = async()=> {
  // console.log(edit.value.editKey)
  //todo:将修改的数据 key,value传递给后端
  //  console.log(values)
  const res=await myAxios.post("/api/team/add",addRequest.value)
  if(res.data.code == 0 && res.data.data){
    showSuccessToast("创建成功")
    router.replace("\\team")
  }
}
// console.log(addRequest);
</script>


<style scoped>

</style>