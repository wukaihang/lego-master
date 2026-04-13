import { ref, computed, ComputedRef, reactive, toRef } from 'vue'
import { useStore } from 'vuex'

interface LoadParams {
  pageIndex: number;
  pageSize: number;
  [key: string]: any;
}

const useLoadMore = (actionName: string, total: ComputedRef<number>, params: LoadParams = { pageIndex: 0, pageSize: 8}) => {
  const store = useStore()
  const requestParams = reactive(params)
  const totalPage = computed(() => Math.ceil(total.value / params.pageSize))
  const isFirstPage = computed(() => requestParams.pageIndex === 0)
  const isLastPage = computed(() => totalPage.value === 0 || totalPage.value === requestParams.pageIndex + 1)
  const dispatchPage = () => store.dispatch(actionName, { searchParams: { ...requestParams } })

  const loadMorePage = () => {
    if (isLastPage.value) {
      return
    }
    requestParams.pageIndex++
    dispatchPage()
  }
  const goToPage = (index: number) => {
    if (index < 0 || index >= totalPage.value) {
      return
    }
    requestParams.pageIndex = index
    dispatchPage()
  }
  const loadPrevPage = () => {
    if (isFirstPage.value) {
      return
    }
    requestParams.pageIndex--
    dispatchPage()
  }
  const pageIndex = toRef(requestParams, 'pageIndex')
  return {
    loadMorePage,
    isLastPage,
    pageIndex,
    loadPrevPage,
    isFirstPage,
    requestParams,
    goToPage,
    totalPage
  }
}

export default useLoadMore
