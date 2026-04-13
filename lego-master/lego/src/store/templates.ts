import { Module, MutationTree, ActionTree, GetterTree } from 'vuex'
import { GlobalDataProps, actionWrapper, ActionPayload } from './index'
import { RespListData, RespData } from './respTypes'
import { PageData } from './editor'

export type TemplateProps = Required<Omit<PageData, 'props' | 'setting'>>

export interface TemplatesProps {
  data: TemplateProps[];
  totalTemplates: number;
  works: TemplateProps[];
  totalWorks: number;
}

const mutations: MutationTree<TemplatesProps> = {
  fetchTemplates(state, rawData: RespListData<TemplateProps>) {
    const { count, list } = rawData.data
    state.data = [ ...state.data, ...list ]
    state.totalTemplates = count
  },
  fetchWorks(state, rawData: RespListData<TemplateProps>) {
    const { count, list } = rawData.data
    state.works = list
    state.totalWorks = count
  },
  fetchTemplate(state, rawData: RespData<TemplateProps>) {
    state.data = [ rawData.data ]
  },
  createWork(state, rawData: RespData<TemplateProps>) {
    state.works = [ rawData.data, ...state.works ]
    state.totalWorks += 1
  },
  deleteWork(state, rawData: RespData<TemplateProps>) {
    const targetId = rawData.data?.id || rawData.payload?.urlParams?.id
    if (targetId) {
      state.works = state.works.filter(work => work.id !== targetId)
      state.totalWorks = Math.max(0, state.totalWorks - 1)
    }
  }
}

const actions: ActionTree<TemplatesProps, GlobalDataProps> = {
  fetchTemplates: actionWrapper('/templates', 'fetchTemplates'),
  fetchWorks: actionWrapper('/works', 'fetchWorks'),
  fetchTemplate: actionWrapper('/templates/:id', 'fetchTemplate'),
  createWork: actionWrapper('/works', 'createWork', { method: 'post' }),
  copyWork: actionWrapper('/works/copy/:id', 'createWork', { method: 'post' }),
  async deleteWork(context, payload: number | ActionPayload) {
    const finalPayload = typeof payload === 'number' ? { urlParams: { id: payload } } : payload
    return await actionWrapper('/works/:id', 'deleteWork', { method: 'delete' })(context, finalPayload)
  }
}

const getters: GetterTree<TemplatesProps, GlobalDataProps> = {
  getTemplateById: (state) => (id: number) => {
    return state.data.find(t => t.id === id)
  }
}

const templates: Module<TemplatesProps, GlobalDataProps> = {
  state: {
    data: [],
    totalTemplates: 0,
    works: [],
    totalWorks: 0
  },
  mutations,
  actions,
  getters
}

export default templates
