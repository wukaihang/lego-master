<template>
  <div class="mywork-container content-container">
    <a-row type="flex" justify="space-between" align="middle" class="poster-title">
      <h2>{{ currentTabTitle }}</h2>
      <a-button type="primary" size="large" @click="createDesign" :loading="creatingWork">
        {{ createButtonText }}
      </a-button>
    </a-row>

    <a-tabs @change="changeCategory" :activeKey="activeTabKey">
      <a-tab-pane key="0" tab="我的作品">
      </a-tab-pane>
      <a-tab-pane key="1" tab="我的模版">
      </a-tab-pane>
    </a-tabs>

    <a-empty v-if="works.length === 0 && !isLoading">
      <template v-slot:description>
        <span>{{ emptyText }}</span>
      </template>
      <a-button type="primary" size="large" @click="createDesign" :loading="creatingWork">
        创建你的第一个设计 🎉
      </a-button>
    </a-empty>

    <works-list
      :list="works"
      @on-delete="onDelete"
      @on-copy="onCopy"
      :loading="isLoading"
    >
    </works-list>

    <a-row v-if="totalPage > 0" type="flex" justify="center" align="middle" class="pagination-row">
      <ul class="ant-pagination">
        <li class="ant-pagination-prev" :class="{ 'ant-pagination-disabled': isFirstPage }">
          <a class="ant-pagination-item-link" @click.prevent="loadPrevPage">上一页</a>
        </li>
        <li
          v-for="item in totalPage"
          :key="item"
          class="ant-pagination-item"
          :class="{ 'ant-pagination-item-active': (pageIndex + 1) === item }"
        >
          <a @click.prevent="goToPage(item - 1)">{{ item }}</a>
        </li>
        <li class="ant-pagination-next" :class="{ 'ant-pagination-disabled': isLastPage }">
          <a class="ant-pagination-item-link" @click.prevent="loadMorePage">下一页</a>
        </li>
      </ul>
    </a-row>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { GlobalDataProps } from '../store/index'
import WorksList from '../components/WorksList.vue'
import useLoadMore from '../hooks/useLoadMore'

export default defineComponent({
  components: {
    WorksList
  },
  setup () {
    const store = useStore<GlobalDataProps>()
    const router = useRouter()
    const works = computed(() => store.state.templates.works)
    const total = computed(() => store.state.templates.totalWorks)
    const isLoading = computed(() => store.getters.isOpLoading('fetchWorks'))
    const creatingWork = computed(() => store.getters.isOpLoading('createWork'))
    const isTemplate = ref(0)
    const activeTabKey = computed(() => isTemplate.value.toString())
    const currentTabTitle = computed(() => isTemplate.value === 1 ? '我的模版' : '我的作品')
    const emptyText = computed(() => isTemplate.value === 1 ? '还没有任何模版' : '还没有任何作品')
    const createButtonText = computed(() => '新建作品')

    const getSearchParams = () => {
      const params: { pageIndex: number; pageSize: number; isTemplate?: number } = {
        pageIndex: 0,
        pageSize: 4
      }
      if (isTemplate.value === 1) {
        params.isTemplate = 1
      }
      return params
    }

    const { isLastPage, loadMorePage, isFirstPage,
      loadPrevPage, pageIndex, requestParams, goToPage, totalPage } = useLoadMore('fetchWorks', total, getSearchParams())

    const fetchWorks = async () => {
      await store.dispatch('fetchWorks', { searchParams: { ...requestParams } })
    }

    onMounted(async () => {
      await fetchWorks()
    })

    const onDelete = async (id: number) => {
      await store.dispatch('deleteWork', id)
      if (works.value.length === 1 && pageIndex.value > 0) {
        requestParams.pageIndex = pageIndex.value - 1
      }
      await fetchWorks()
    }

    const onCopy = (id: number) => {
      store.dispatch('copyWork', id).then(({ data }) => {
        router.push(`/editor/${data.id}`)
      })
    }

    const createDesign = () => {
      store.dispatch('createWork', { data: { title: '未命名作品' } }).then(({ data }) => {
        router.push(`/editor/${data.id}`)
      })
    }

    const changeCategory = async (key: string) => {
      isTemplate.value = parseInt(key)
      requestParams.pageIndex = 0
      if (isTemplate.value === 1) {
        requestParams.isTemplate = 1
      } else {
        delete requestParams.isTemplate
      }
      await fetchWorks()
    }

    return {
      works,
      onDelete,
      onCopy,
      isLoading,
      changeCategory,
      createDesign,
      creatingWork,
      loadMorePage,
      isLastPage,
      isFirstPage,
      loadPrevPage,
      pageIndex,
      goToPage,
      totalPage,
      currentTabTitle,
      emptyText,
      activeTabKey,
      createButtonText
    }
  }
})
</script>

<style>
.mywork-container .ant-input-search {
  width: 30%;
}
.searchResult {
  display: flex;
  align-items: center;
}
#main-chart {
  position: relative
}
.chart-loading {
  position: absolute;
  left: 50%;
  top: 50%;
}
.poster-title {
  margin-bottom: 16px;
}
.pagination-row {
  margin-top: 24px;
}
.ant-pagination-disabled .ant-pagination-item-link {
  pointer-events: none;
  cursor: not-allowed;
}
</style>
