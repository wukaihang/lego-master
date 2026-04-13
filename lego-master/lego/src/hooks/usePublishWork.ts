import { computed, ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
import { message } from 'ant-design-vue'
import { GlobalDataProps } from '../store/index'
import useSaveWork from './useSaveWork'
import { takeScreenshotAndUpload } from '../helper'

function usePublishWork() {
  // 数据准备
  const { saveWork } = useSaveWork(true)
  const route = useRoute()
  const currentWorkId = route.params.id
  const store = useStore<GlobalDataProps>()
  const channels = computed(() => store.state.editor.channels)
  const isPublishing = ref(false)

  const doPublish = async (el: HTMLElement, isTemplate = false) => {
    isPublishing.value = true
    try {
      const resp = await takeScreenshotAndUpload(el)
      if (resp) {
        store.commit('updatePage', { key: 'coverImg', value: resp.data.urls[0], isRoot: true })
        await saveWork()
        const actionName = isTemplate ? 'publishTemplate' : 'publishWork'
        await store.dispatch(actionName, { urlParams: { id: currentWorkId }})
        if (!isTemplate) {
          await store.dispatch('fetchChannels', { urlParams: { id: currentWorkId }})
          if (channels.value.length === 0) {
            await store.dispatch('createChannel', { data: { name: '默认', workId: parseInt(currentWorkId as string) }})
          }
        }
        message.success(isTemplate ? '已发布为模板' : '发布成功', 1)
        return true
      }
      return false
    } catch (e) {
      console.error(e)
      return false
    } finally {
      isPublishing.value = false
    }
  }

  const publishWork = async (el: HTMLElement) => {
    return await doPublish(el, false)
  }

  const publishTemplate = async (el: HTMLElement) => {
    return await doPublish(el, true)
  }

  return {
    publishWork,
    publishTemplate,
    isPublishing
  }
}

export default usePublishWork
