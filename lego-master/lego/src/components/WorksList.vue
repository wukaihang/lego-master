<template>
  <div class="works-list-component">
    <a-skeleton v-if="loading" active :paragraph="{ rows: 6 }"/>
    <a-row v-else-if="list.length > 0" :gutter="[20, 20]" class="works-grid">
      <a-col :span="6" v-for="item in list" :key="item.id" class="poster-item">
        <div class="work-card">
          <router-link :to="`/editor/${item.id}`" class="work-cover-link">
            <div class="work-cover">
              <img :src="item.coverImg" v-if="item.coverImg" />
              <img src="http://typescript-vue.oss-cn-beijing.aliyuncs.com/vue-marker/5f81cca3f3bf7a0e1ebaf885.png" v-else />
              <div class="work-mask">
                <span class="work-enter">进入作品</span>
              </div>
            </div>
          </router-link>

          <div class="work-body">
            <div class="work-main">
              <div>
                <h3 class="work-title">{{ item.title || '未命名作品' }}</h3>
                <p class="work-desc">作品 ID：{{ item.id }}</p>
              </div>
              <div class="tag-list">
                <a-tag color="red" v-if="item.status === 1">
                  未发布
                </a-tag>
                <a-tag color="green" v-if="item.status === 2">
                  已发布
                </a-tag>
              </div>
            </div>

            <div class="work-actions">
              <router-link :to="`/editor/${item.id}`" class="enter-link">
                <a-button type="primary">编辑作品</a-button>
              </router-link>
              <a-button @click="copyClicked(item.id)">复制</a-button>
              <a-button danger @click="deleteClicked(item.id)">删除</a-button>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>
    <a-empty v-else description="当前页没有作品" />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { TemplateProps } from '../store/templates'
import { Modal } from 'ant-design-vue'
export default defineComponent({
  name: 'works-list',
  emits: ['on-copy', 'on-delete'],
  props: {
    list: {
      type: Array as PropType<TemplateProps[]>,
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    },
    transferStatus: {
      type: Boolean,
      default: false
    }
  },
  setup (_props, context) {
    const deleteClicked = (id: number) => {
      Modal.confirm({
        title: '确定要删除该作品吗？',
        okText: '删除',
        okType: 'danger',
        cancelText: '取消',
        onOk: () => {
          context.emit('on-delete', id)
        }
      })
    }
    const copyClicked = (id: number) => {
      context.emit('on-copy', id)
    }

    return {
      deleteClicked,
      copyClicked,
    }
  }
})
</script>

<style scoped>
.works-grid {
  margin-top: 8px;
}
.work-card {
  overflow: hidden;
  border: 1px solid #ebeef5;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgba(31, 35, 41, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.work-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 38px rgba(31, 35, 41, 0.14);
}
.work-cover-link {
  display: block;
}
.work-cover {
  position: relative;
  height: 220px;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4ecfb 100%);
}
.work-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.work-mask {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(17, 24, 39, 0.18);
  opacity: 0;
  transition: opacity 0.2s ease;
}
.work-card:hover .work-mask {
  opacity: 1;
}
.work-enter {
  padding: 10px 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.95);
  color: #111827;
  font-weight: 600;
}
.work-body {
  padding: 16px;
}
.work-main {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}
.work-title {
  margin: 0;
  color: #1f2937;
  font-size: 16px;
  font-weight: 700;
}
.work-desc {
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 12px;
}
.work-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  flex-wrap: wrap;
}
.enter-link {
  display: inline-block;
}
.tag-list {
  flex-shrink: 0;
}
</style>
