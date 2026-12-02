<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card flat bordered class="login-card q-pa-lg">
      <q-card-section>
        <div class="text-h5 text-weight-bold">ورود به سامانه</div>

        <div class="text-grey q-mt-sm">به سامانه خدمات منزل خوش آمدید</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="handleLogin" class="q-gutter-md">
          <q-input
            v-model="form.mobile"
            label="شماره موبایل"
            outlined
            dir="ltr"
            maxlength="11"
            :rules="[
              (val) => !!val || 'شماره موبایل الزامی است',
              (val) => /^09\d{9}$/.test(val) || 'شماره موبایل معتبر نیست',
            ]"
          />

          <q-input
            v-model="form.password"
            label="رمز عبور"
            outlined
            :type="showPassword ? 'text' : 'password'"
            :rules="[(val) => !!val || 'رمز عبور الزامی است']"
          >
            <template #append>
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showPassword = !showPassword"
              />
            </template>
          </q-input>

          <q-banner v-if="error" class="bg-red-1 text-negative rounded-borders">
            {{ error }}
          </q-banner>

          <q-btn
            type="submit"
            color="primary"
            label="ورود"
            class="full-width"
            size="lg"
            :loading="store.state.auth.loading"
          />

          <div class="text-center">
            <router-link to="/account/register">
              حساب کاربری ندارید؟ ثبت‌نام کنید
            </router-link>
          </div>
        </q-form>
      </q-card-section>

      <q-separator />

      <q-card-section class="bg-blue-1">
        <div class="text-weight-bold q-mb-sm">حساب‌های آزمایشی</div>

        <div class="text-caption">مشتری: 09121111111</div>

        <div class="text-caption">اوستاکار: 09123333333</div>

        <div class="text-caption">رمز عبور هر دو: 123456</div>

        <q-btn
          flat
          dense
          color="primary"
          label="ورود آزمایشی اوستاکار"
          class="q-mt-sm"
          @click="loginAsTechnician"
        />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAppStore } from "@/store";

const router = useRouter();
const route = useRoute();
const store = useAppStore();

const form = reactive({
  mobile: "",
  password: "",
});

const error = ref("");
const showPassword = ref(false);

const handleLogin = async () => {
  error.value = "";

  try {
    const user = await store.dispatch("auth/LOGIN", {
      mobile: form.mobile,
      password: form.password,
    });

    if (!user || !user.role) {
      throw new Error("اطلاعات کاربر معتبر نیست.");
    }

    const dashboards: Record<string, string> = {
      customer: "/customer/dashboard",
      technician: "/technician/dashboard",
    };

    const dashboard = dashboards[user.role];

    if (!dashboard) {
      throw new Error("نقش کاربری معتبر نیست.");
    }

    const redirect = route.query.redirect;

    if (
      typeof redirect === "string" &&
      redirect.startsWith("/") &&
      !redirect.startsWith("//")
    ) {
      const resolved = router.resolve(redirect);

      const allowedRoles = resolved.matched.flatMap(
        (record) => record.meta.roles || []
      );

      const canAccess =
        resolved.matched.length > 0 &&
        resolved.name !== "Account-Sign-in" &&
        (allowedRoles.length === 0 || allowedRoles.includes(user.role));

      await router.replace(canAccess ? redirect : dashboard);
    } else {
      await router.replace(dashboard);
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : "خطا در ورود";
  }
};

const loginAsTechnician = async () => {
  form.mobile = "09123333333";
  form.password = "123456";

  await handleLogin();
};
</script>

<style scoped lang="scss">
.login-card {
  width: 100%;
  max-width: 430px;
  border-radius: 12px;
}
</style>
