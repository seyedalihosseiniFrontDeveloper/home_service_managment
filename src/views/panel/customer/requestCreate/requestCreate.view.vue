<template>
  <q-page class="request-create-page">
    <div class="row q-col-gutter-lg">
      <div class="col-12 col-lg-12">
        <q-card flat bordered class="form-card">
          <q-card-section class="form-card-header">
            <div class="row items-center">
              <q-icon
                name="description"
                color="primary"
                size="24px"
                class="q-ml-sm"
              />
              <div>
                <div class="text-subtitle1 text-weight-bold">
                  اطلاعات درخواست شما
                </div>
                <div class="text-caption text-grey-7">
                  لطفاً اطلاعات زیر را با دقت تکمیل کنید.
                </div>
              </div>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section class="q-pa-lg">
            <q-form
              ref="requestForm"
              @submit.prevent="submitRequest"
              class="q-gutter-y-lg"
            >
              <div>
                <div class="field-title">
                  <span class="field-number">۱</span>
                  <span>چه خدمتی نیاز دارید؟</span>
                  <span class="required-star">*</span>
                </div>

                <div class="text-caption text-grey-7 q-mb-md">
                  نوع خدمات موردنظر خود را انتخاب کنید.
                </div>

                <q-select
                  v-model="form.serviceType"
                  :options="SERVICE_TYPES"
                  label="انتخاب نوع خدمت"
                  outlined
                  emit-value
                  map-options
                  clearable
                  behavior="menu"
                  color="primary"
                  class="custom-input"
                  popup-content-class="service-select-menu"
                  :rules="[(val) => !!val || 'لطفاً نوع خدمت را انتخاب کنید']"
                >
                  <template #prepend>
                    <q-icon name="home_repair_service" color="primary" />
                  </template>

                  <template #selected-item="scope">
                    <span>{{ scope.opt.label }}</span>
                  </template>

                  <template #no-option>
                    <q-item>
                      <q-item-section class="text-grey">
                        خدمتی یافت نشد.
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </div>

              <q-separator color="grey-3" />

              <div>
                <div class="field-title">
                  <span class="field-number">۲</span>
                  <span>محل ارائه خدمت</span>
                  <span class="required-star">*</span>
                </div>

                <div class="text-caption text-grey-7 q-mb-md">
                  آدرس دقیق محل حضور متخصص را وارد کنید.
                </div>

                <q-input
                  v-model="form.address"
                  outlined
                  type="textarea"
                  rows="3"
                  label="آدرس کامل"
                  placeholder="استان، شهر، خیابان، کوچه، پلاک و واحد..."
                  color="primary"
                  class="custom-input"
                  maxlength="500"
                  counter
                  :rules="[
                    (val) => !!val?.trim() || 'وارد کردن آدرس الزامی است',
                    (val) =>
                      val?.trim().length >= 10 ||
                      'آدرس باید حداقل ۱۰ کاراکتر باشد',
                  ]"
                >
                  <template #prepend>
                    <q-icon
                      name="location_on"
                      color="primary"
                      class="self-start q-mt-sm"
                    />
                  </template>
                </q-input>
              </div>

              <q-separator color="grey-3" />

              <div>
                <div class="field-title">
                  <span class="field-number">۳</span>
                  <span>توضیحات درخواست</span>
                  <span class="required-star">*</span>
                </div>

                <div class="text-caption text-grey-7 q-mb-md">
                  مشکل یا نیاز خود را به‌صورت کامل شرح دهید.
                </div>

                <q-input
                  v-model="form.description"
                  outlined
                  type="textarea"
                  rows="5"
                  label="شرح درخواست"
                  placeholder="برای مثال: شیر آب آشپزخانه نشتی دارد و نیاز به بررسی و تعمیر آن است..."
                  color="primary"
                  class="custom-input"
                  maxlength="1500"
                  counter
                  :rules="[
                    (val) => !!val?.trim() || 'توضیحات درخواست الزامی است',
                    (val) =>
                      val?.trim().length >= 10 ||
                      'توضیحات باید حداقل ۱۰ کاراکتر باشد',
                  ]"
                >
                  <template #prepend>
                    <q-icon
                      name="edit_note"
                      color="primary"
                      class="self-start q-mt-sm"
                    />
                  </template>
                </q-input>
              </div>

              <div class="submit-section">
                <q-btn
                  type="submit"
                  unelevated
                  color="primary"
                  class="submit-btn"
                  :loading="loading"
                  label="ثبت نهایی درخواست"
                  icon-right="arrow_back"
                  size="lg"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useQuasar, QForm } from "quasar";

import { SERVICE_TYPES } from "@/constants/service-types";
import { ServiceType } from "@/types/request.types";
import { useAppStore } from "@/store";

const router = useRouter();
const $q = useQuasar();
const store = useAppStore();

const requestForm = ref<QForm | null>(null);
const loading = ref(false);

const form = reactive({
  serviceType: null as ServiceType | null,
  address: "",
  description: "",
});

const submitRequest = async () => {
  if (loading.value) return;

  const isValid = await requestForm.value?.validate();

  if (!isValid || !form.serviceType) return;

  loading.value = true;

  try {
    const request = await store.dispatch("requests/CREATE_REQUEST", {
      serviceType: form.serviceType,
      address: form.address.trim(),
      description: form.description.trim(),
    });

    $q.notify({
      type: "positive",
      message: `درخواست ${request.id} با موفقیت ثبت شد.`,
      caption: "در حال انتقال به فهرست درخواست‌های شما...",
      position: "top",
      timeout: 2000,
      icon: "check_circle",
    });

    await router.replace({
      name: "CustomerRequestList",
    });
  } catch (err) {
    $q.notify({
      type: "negative",
      message:
        err instanceof Error
          ? err.message
          : "خطا در ثبت درخواست. لطفاً مجدداً تلاش کنید.",
      position: "top",
      timeout: 4000,
    });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped lang="scss">
.request-create-page {
  min-height: 100%;
  padding: 28px 24px;
}

.page-container {
  max-width: 1250px;
  margin: 0 auto;
}

.page-header {
  padding: 8px 0;
}

.header-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: #eaf0ff;
  color: #315cf5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.steps-card {
  background: white;
  border: 1px solid #edf0f5;
  border-radius: 18px;
  padding: 22px 28px;
  box-shadow: 0 4px 20px rgba(25, 45, 90, 0.03);
}

.step-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #9aa2b1;
  white-space: nowrap;
  min-width: 0;
}

.step-item.active {
  color: #315cf5;
}

.step-number {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 13px;
  background: #f1f3f7;
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-item.active .step-number {
  background: #eaf0ff;
  color: #315cf5;
}

.step-line {
  height: 1px;
  flex: 1;
  min-width: 18px;
  margin: 0 18px;
  background: #e9edf4;
}

.form-card {
  border-radius: 20px;
  background: white;
  border-color: #edf0f5;
  box-shadow: 0 5px 25px rgba(25, 45, 90, 0.035);
  overflow: hidden;
}

.form-card-header {
  padding: 24px 28px;
  background: #fcfdff;
}

.field-title {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 15px;
  font-weight: 700;
  color: #263248;
  margin-bottom: 10px;
}

.field-number {
  width: 27px;
  height: 27px;
  border-radius: 9px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  background: #eaf0ff;
  color: #315cf5;
  font-size: 13px;
}

.required-star {
  color: #e53935;
}

.custom-input {
  :deep(.q-field__control) {
    border-radius: 12px;
    min-height: 52px;
  }

  :deep(.q-field__control:before) {
    border-color: #e3e8f0;
  }

  :deep(.q-field__control:hover:before) {
    border-color: #9aafff;
  }

  :deep(.q-field--focused .q-field__control:after) {
    border-width: 2px;
  }

  :deep(textarea) {
    line-height: 1.9;
  }
}

.submit-section {
  padding-top: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.submit-btn {
  width: auto;
  min-width: 220px;
  max-width: 100%;
  min-height: 46px;
  padding: 0 24px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0;
}

@media (max-width: 768px) {
  .submit-btn {
    min-width: 200px;
    min-height: 44px;
  }
}

@media (max-width: 480px) {
  .submit-section {
    width: 100%;
  }

  .submit-btn {
    width: 100%;
    min-width: 0;
    min-height: 48px;
  }
}
.sidebar-column {
  position: sticky;
  top: 24px;
}

.guide-card {
  border: 1px solid #edf0f5;
  border-radius: 18px;
  background: white;
  box-shadow: 0 5px 25px rgba(25, 45, 90, 0.035);
}

.guide-icon {
  width: 42px;
  height: 42px;
  background: #fff6df;
  color: #e6a000;
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.guide-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 14px 0;
  border-bottom: 1px solid #f0f2f6;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.guide-item > .q-icon {
  flex-shrink: 0;
  margin-top: 2px;
}

.info-card {
  background: #edf3ff;
  border: 1px solid #dce7ff;
  border-radius: 18px;
}

.security-note {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 5px;
}

@media (max-width: 1023px) {
  .sidebar-column {
    position: static;
  }
}

@media (max-width: 600px) {
  .request-create-page {
    padding: 20px 12px;
  }

  .page-header {
    .text-h5 {
      font-size: 18px;
    }
  }

  .header-icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
  }

  .steps-card {
    padding: 16px 12px;
  }

  .step-item {
    gap: 6px;

    > div:last-child {
      font-size: 11px;
    }
  }

  .step-number {
    width: 34px;
    height: 34px;
    border-radius: 10px;
  }

  .step-line {
    margin: 0 7px;
    min-width: 8px;
  }

  .form-card-header {
    padding: 20px 16px;
  }

  .form-card .q-card-section {
    padding: 20px 16px;
  }
}
</style>
