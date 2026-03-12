<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="edit.currentValue"
          :name="edit.editKey"
          :label="edit.editName"
          :placeholder="`请输入${edit.editName}`"
      />
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        提交
      </van-button>
    </div>
  </van-form>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useRoute, useRouter} from "vue-router";
import myAxios from "../plugin/myAxios.ts";
import {showSuccessToast} from "vant";
const router=useRouter();
const route=useRoute()
const edit=ref({
  editId:route.query.editId,
  editKey:route.query.editKey,
  editName:route.query.editName,
  currentValue:route.query.currentValue
})
const onSubmit = async()=> {
   // console.log(edit.value.editKey)
  //todo:将修改的数据 key,value传递给后端
  //  console.log(values)
  const res=await myAxios.post("/api/user/update",{
    "id":edit.value.editId,
    [edit.value.editKey]:edit.value.currentValue,
  })
  if(res.data.code == 0 && res.data.data){
    showSuccessToast("修改成功")
    router.back()
  }
}
</script>
<style scoped>

</style>
