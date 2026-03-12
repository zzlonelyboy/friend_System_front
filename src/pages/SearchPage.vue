<template>
  <form action="/">
    <van-search
        v-model="searchText"
        show-action
        placeholder="请输入搜索关键词"
        @search="onSearch"
        @cancel="onCancel"
    />
  </form>
  <div v-if="activeIds.length === 0">请选择标签</div>
  <van-row :gutter="[20, 20]" style="padding: 5px">
    <van-col v-for="tag in activeIds" span="6">
      <van-tag closeable size="medium" type="primary" @close="onClose(tag)">
        {{tag}}
      </van-tag>
    </van-col>
  </van-row>
  <van-tree-select
      v-model:active-id="activeIds"
      v-model:main-active-index="activeIndex"
      :items="tagList"
  />
  <div style="padding:20px" >
    <van-button type="primary"block @click="doSearch">提交</van-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {useRoute, useRouter} from "vue-router";

const searchText = ref('');

const originTagList = [
  {
    text: '语言',
    children: [
      { text: 'java', id: 'java' },
      { text: 'python', id: 'python' },
      { text: 'Pascal', id: 'pascal' },
    ],
  },
  // {
  //   text: '江苏',
  //   children: [
  //     { text: '南京', id: '南京' },
  //     { text: '无锡', id: '无锡' },
  //     { text: '徐州', id: '徐州' },
  //   ],
  // },
  // { text: '福建', disabled: true },
];

//这种拷贝方法originTagListCopy是浅拷贝，即赋值的只是地址，不会改变内部值。
// const originTagListCopy=[...originTagList];
// ref(originTagList) 相当于 tagList.value指向的是originTagList的地址，修改tagList就会改变originTagList
let tagList= ref(originTagList);

const activeIds = ref([]);
const activeIndex = ref(0);
const router=useRouter();
//从选中的id列表中删除需要去除的标签
const onClose=(tag:number) =>{
  activeIds.value=activeIds.value.filter((item)=>{
    return item !== tag;
  })
}
// const onSearch = () => {
//   //当前版本每次都是在tagList的基础上搜索，导致越筛选越少,且当前会修改tagList.value导致originTagList修改，
//   //但是实际上筛选不该改变完整的数组originTagList,以便之后修复
//   if(searchText.value.length > 0) {
//     tagList.value.forEach(parentTag => {
//       parentTag.children = parentTag.children.filter(
//           item => item.text.includes(searchText.value)
//       )
//     })
//   }
//   else{
//     tagList.value=originTagList;
//   }
// }
const onSearch=()=>{
  if(searchText.value.length!==0){
  tagList.value = originTagList.map(parentTag=>{
    const tempChildern = [...parentTag.children];
    const tempParentTag = {...parentTag};
    tempParentTag.children = tempChildern.filter(item => item.text.includes(searchText.value))
    return tempParentTag;
  })
  }else{
    searchText.value='';
    tagList.value=originTagList;
  }
}

const doSearch=()=>{
  router.push({
    path:"/searchResult",
    query:{
      tags:activeIds.value,
    }
  })
}
const onCancel=()=>{
  tagList.value=originTagList;
}
</script>

<style scoped>

</style>