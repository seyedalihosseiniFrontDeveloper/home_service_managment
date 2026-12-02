<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card flat bordered class="register-card q-pa-lg">
      <q-card-section>
        <div class="text-h5 text-weight-bold">ایجاد حساب کاربری</div>

        <div class="text-grey q-mt-sm">ثبت‌نام مشتریان خدمات منزل</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="handleRegister" class="q-gutter-md">
          <q-input
            v-model="form.fullName"
            label="نام و نام خانوادگی"
            outlined
            :rules="[(val) => !!val?.trim() || 'نام الزامی است']"
          />

          <q-input
            v-model="form.mobile"
            label="شماره موبایل"
            outlined
            dir="ltr"
            maxlength="11"
            :rules="[
              (val) => /^09\d{9}$/.test(val) || 'شماره موبایل معتبر نیست',
            ]"
          />

          <q-input
            v-model="form.password"
            label="رمز عبور"
            outlined
            type="password"
            :rules="[(val) => val?.length >= 6 || 'حداقل ۶ کاراکتر وارد کنید']"
          />

          <q-input
            v-model="form.confirmPassword"
            label="تکرار رمز عبور"
            outlined
            type="password"
            :rules="[(val) => val === form.password || 'رمز عبور یکسان نیست']"
          />

          <q-banner v-if="error" class="bg-red-1 text-negative">
            {{ error }}
          </q-banner>

          <q-btn
            type="submit"
            label="ثبت‌نام"
            color="primary"
            class="full-width"
            size="lg"
            :loading="loading"
          />

          <div class="text-center">
            <router-link to="/account/sign-in">
              قبلاً ثبت‌نام کرده‌اید؟ ورود
            </router-link>
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useAppStore } from "@/store";

const router = useRouter();
const store = useAppStore();

const loading = ref(false);
const error = ref("");

const form = reactive({
  fullName: "",
  mobile: "",
  password: "",
  confirmPassword: "",
});

const handleRegister = async () => {
  error.value = "";
  loading.value = true;

  try {
    await store.dispatch("auth/REGISTER", {
      fullName: form.fullName.trim(),
      mobile: form.mobile,
      password: form.password,
    });

    await router.replace("/customer/dashboard");
  } catch (err) {
    error.value = err instanceof Error ? err.message : "خطا در ثبت‌نام";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped lang="scss">
.register-card {
  width: 100%;
  max-width: 430px;
  border-radius: 12px;
}
</style>
