<template>
  <q-page class="dashboard-page" dir="rtl">
    <div class="dashboard-container">
      <!-- Welcome Header -->
      <section class="welcome-section">
        <div class="welcome-content">
          <div class="welcome-icon">
            <q-icon name="waving_hand" size="32px" />
          </div>

          <div class="welcome-text">
            <h1>سلام، خوش آمدید</h1>
            <p>
              به پنل مدیریت خدمات منزل خوش آمدید. از اینجا می‌توانید درخواست‌های
              خود را مدیریت و پیگیری کنید.
            </p>
          </div>
        </div>

        <q-btn
          unelevated
          color="primary"
          icon="add"
          label="ثبت درخواست جدید"
          to="/customer/requestCreate"
          class="new-request-btn"
          no-caps
        />
      </section>

      <!-- Statistics -->
      <section class="stats-section">
        <div class="section-heading">
          <div>
            <h2>نمای کلی فعالیت‌ها</h2>
            <p>خلاصه‌ای از وضعیت درخواست‌های شما</p>
          </div>
        </div>

        <div class="stats-grid">
          <q-card
            v-for="item in cards"
            :key="item.title"
            flat
            bordered
            class="stat-card"
          >
            <q-card-section class="stat-card-content">
              <div class="stat-top">
                <div class="stat-icon" :class="`icon-${item.color}`">
                  <q-icon :name="item.icon" />
                </div>

                <span class="stat-label">{{ item.title }}</span>
              </div>

              <div class="stat-value">
                {{ item.value }}
              </div>

              <div class="stat-bottom">
                <span>{{ item.description }}</span>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </section>

      <!-- Latest Requests -->
      <section class="latest-section">
        <div class="section-heading latest-heading">
          <div>
            <h2>آخرین درخواست‌ها</h2>
            <p>آخرین درخواست‌های ثبت‌شده شما</p>
          </div>

          <q-btn
            flat
            color="primary"
            label="مشاهده همه"
            icon-left="arrow_back"
            to="/customer/requestList"
            no-caps
            class="view-all-btn"
          />
        </div>

        <div v-if="latestRequests.length" class="latest-requests">
          <q-card
            v-for="request in latestRequests"
            :key="request.id"
            flat
            bordered
            class="latest-request-card"
            clickable
            :to="`/customer/requests/${request.id}`"
          >
            <q-card-section class="latest-card-content">
              <div class="latest-request-main">
                <div class="request-icon">
                  <q-icon name="home_repair_service" />
                </div>

                <div class="request-info">
                  <strong>{{ request.id }}</strong>
                  <span>{{ getServiceLabel(request.serviceType) }}</span>
                </div>
              </div>

              <div class="request-address">
                <q-icon name="location_on" />
                <span>{{ request.address || "آدرس ثبت نشده" }}</span>
              </div>

              <div class="request-status">
                <q-badge
                  :color="getStatus(request.status).color"
                  class="status-badge"
                >
                  <q-icon
                    :name="getStatus(request.status).icon"
                    class="q-ml-xs"
                  />
                  {{ getStatus(request.status).label }}
                </q-badge>
              </div>

              <div class="request-arrow">
                <q-icon name="chevron_left" />
              </div>
            </q-card-section>
          </q-card>
        </div>

        <div v-else class="empty-requests">
          <div class="empty-icon">
            <q-icon name="inbox" />
          </div>

          <h3>هنوز درخواستی ثبت نکرده‌اید</h3>
          <p>برای استفاده از خدمات، اولین درخواست خود را ثبت کنید.</p>

          <q-btn
            unelevated
            color="primary"
            icon="add"
            label="ثبت درخواست جدید"
            to="/customer/requests/create"
            no-caps
          />
        </div>
      </section>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useAppStore } from "@/store";
import { REQUEST_STATUSES } from "@/constants/request-status";

const store = useAppStore();

const myRequests = computed(() => {
  return store.getters["requests/myRequests"] ?? [];
});

const cards = computed(() => [
  {
    title: "کل درخواست‌ها",
    value: myRequests.value.length,
    icon: "description",
    color: "primary",
    description: "تمام درخواست‌های ثبت‌شده",
  },
  {
    title: "در انتظار تخصیص",
    value: countByStatus("pending"),
    icon: "hourglass_empty",
    color: "warning",
    description: "درخواست‌های در صف بررسی",
  },
  {
    title: "در حال انجام",
    value: countByStatus("in_progress"),
    icon: "engineering",
    color: "info",
    description: "درخواست‌های فعال",
  },
  {
    title: "تکمیل شده",
    value: countByStatus("completed"),
    icon: "check_circle",
    color: "positive",
    description: "خدمات انجام‌شده",
  },
]);

const latestRequests = computed(() => {
  return [...myRequests.value]
    .sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    })
    .slice(0, 5);
});

function countByStatus(status: string): number {
  return myRequests.value.filter((request) => request.status === status).length;
}

function getStatus(status: string) {
  return (
    REQUEST_STATUSES.find((item) => item.value === status) ?? {
      label: "نامشخص",
      color: "grey",
      icon: "help",
    }
  );
}

function getServiceLabel(serviceType: string): string {
  const services: Record<string, string> = {
    plumbing: "لوله‌کشی",
    electrical: "برق‌کاری",
    cleaning: "نظافت",
    air_conditioning: "سرویس کولر گازی",
  };

  return services[serviceType] ?? "سایر خدمات";
}
</script>

<style lang="scss" scoped>
.dashboard-page {
  min-height: 100vh;
  padding: 32px 24px;
  background: #f7f8fc;
}

.dashboard-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

/* Welcome */

.welcome-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px;
  margin-bottom: 32px;
  background: #fff;
  border: 1px solid #edf0f5;
  border-radius: 20px;
}

.welcome-content {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
}

.welcome-icon {
  width: 64px;
  height: 64px;
  min-width: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #244cff;
  background: #edf0ff;
  border-radius: 18px;
}

.welcome-text {
  min-width: 0;

  h1 {
    margin: 0 0 10px;
    color: #1e293b;
    font-size: 23px;
    font-weight: 800;
  }

  p {
    margin: 0;
    color: #8490a3;
    font-size: 13px;
    line-height: 2;
  }
}

.new-request-btn {
  min-height: 46px;
  padding: 0 18px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

/* Section Heading */

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;

  h2 {
    margin: 0 0 7px;
    color: #1e293b;
    font-size: 18px;
    font-weight: 800;
  }

  p {
    margin: 0;
    color: #94a0b2;
    font-size: 12px;
    line-height: 1.8;
  }
}

/* Statistics */

.stats-section {
  margin-bottom: 36px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.stat-card {
  min-width: 0;
  border-radius: 17px;
  border-color: #edf0f5;
  background: #fff;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(30, 41, 59, 0.06);
  }
}

.stat-card-content {
  padding: 22px;
}

.stat-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-icon {
  width: 46px;
  height: 46px;
  min-width: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  font-size: 23px;

  &.icon-primary {
    color: #244cff;
    background: #edf0ff;
  }

  &.icon-warning {
    color: #d58a12;
    background: #fff5df;
  }

  &.icon-info {
    color: #1685d5;
    background: #e9f5ff;
  }

  &.icon-positive {
    color: #159b68;
    background: #e5f8ef;
  }
}

.stat-label {
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
}

.stat-value {
  margin-top: 22px;
  color: #1e293b;
  font-size: 32px;
  font-weight: 800;
  line-height: 1;
}

.stat-bottom {
  margin-top: 12px;
  color: #94a0b2;
  font-size: 11px;
  line-height: 1.8;
}

/* Latest Requests */

.latest-section {
  padding: 25px;
  background: #fff;
  border: 1px solid #edf0f5;
  border-radius: 20px;
}

.latest-heading {
  margin-bottom: 22px;
}

.view-all-btn {
  border-radius: 9px;
  font-weight: 700;
  font-size: 12px;
}

.latest-requests {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.latest-request-card {
  min-width: 0;
  border-color: #edf0f5;
  border-radius: 14px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d6ddff;
    background: #fcfcff;
  }
}

.latest-card-content {
  display: grid;
  grid-template-columns: minmax(150px, 1fr) minmax(160px, 1.5fr) auto auto;
  align-items: center;
  gap: 18px;
  padding: 16px 18px;
}

.latest-request-main {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.request-icon {
  width: 42px;
  height: 42px;
  min-width: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #244cff;
  background: #edf0ff;
  border-radius: 12px;
  font-size: 20px;
}

.request-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  strong {
    color: #263449;
    font-size: 13px;
    font-weight: 800;
    direction: ltr;
    text-align: right;
    overflow-wrap: anywhere;
  }

  span {
    color: #94a0b2;
    font-size: 11px;
  }
}

.request-address {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  color: #8490a3;
  font-size: 12px;

  .q-icon {
    flex-shrink: 0;
    font-size: 17px;
    color: #e18b31;
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.request-status {
  white-space: nowrap;
}

.status-badge {
  padding: 7px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
}

.request-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a0b2;
  font-size: 20px;
}

/* Empty State */

.empty-requests {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 45px 20px;
  text-align: center;
}

.empty-icon {
  width: 75px;
  height: 75px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  color: #244cff;
  background: #edf0ff;
  border-radius: 22px;
  font-size: 38px;
}

.empty-requests h3 {
  margin: 0 0 9px;
  color: #263449;
  font-size: 16px;
  font-weight: 800;
}

.empty-requests p {
  margin: 0 0 20px;
  color: #94a0b2;
  font-size: 12px;
  line-height: 2;
}

/* Responsive */

@media (max-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .latest-card-content {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) auto auto;
    gap: 12px;
  }
}

@media (max-width: 768px) {
  .dashboard-page {
    padding: 22px 16px;
  }

  .welcome-section {
    align-items: flex-start;
    flex-direction: column;
    padding: 22px;
    gap: 20px;
    border-radius: 16px;
  }

  .welcome-icon {
    width: 52px;
    height: 52px;
    min-width: 52px;
    border-radius: 15px;
  }

  .welcome-text h1 {
    font-size: 20px;
  }

  .welcome-text p {
    font-size: 12px;
  }

  .new-request-btn {
    width: 100%;
  }

  .latest-section {
    padding: 18px;
  }

  .latest-card-content {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 14px;
  }

  .request-address {
    grid-column: 1 / 2;
  }

  .request-status {
    grid-column: 1 / 2;
  }

  .request-arrow {
    grid-column: 2;
    grid-row: 1 / 4;
  }
}

@media (max-width: 480px) {
  .dashboard-page {
    padding: 16px 12px;
  }

  .welcome-section {
    padding: 17px;
    margin-bottom: 24px;
  }

  .welcome-content {
    gap: 12px;
  }

  .welcome-icon {
    width: 44px;
    height: 44px;
    min-width: 44px;
    font-size: 24px;
  }

  .welcome-text h1 {
    font-size: 17px;
    margin-bottom: 6px;
  }

  .welcome-text p {
    font-size: 11px;
    line-height: 1.9;
  }

  .new-request-btn {
    min-height: 43px;
    font-size: 12px;
  }

  .section-heading h2 {
    font-size: 15px;
  }

  .section-heading p {
    font-size: 11px;
  }

  .stats-grid {
    gap: 10px;
  }

  .stat-card {
    border-radius: 13px;
  }

  .stat-card-content {
    padding: 14px 11px;
  }

  .stat-top {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
  }

  .stat-icon {
    width: 36px;
    height: 36px;
    min-width: 36px;
    border-radius: 10px;
    font-size: 19px;
  }

  .stat-label {
    font-size: 11px;
    line-height: 1.7;
  }

  .stat-value {
    margin-top: 14px;
    font-size: 25px;
  }

  .stat-bottom {
    margin-top: 8px;
    font-size: 9px;
  }

  .stats-section {
    margin-bottom: 25px;
  }

  .latest-section {
    padding: 14px;
    border-radius: 15px;
  }

  .latest-heading {
    align-items: flex-start;
    gap: 8px;
  }

  .view-all-btn {
    font-size: 11px;
    padding: 0 5px;
  }

  .latest-card-content {
    padding: 14px 12px;
    gap: 12px;
  }

  .request-icon {
    width: 36px;
    height: 36px;
    min-width: 36px;
    font-size: 18px;
  }

  .request-info strong {
    font-size: 12px;
  }

  .request-info span {
    font-size: 10px;
  }

  .request-address {
    font-size: 10px;
  }

  .status-badge {
    font-size: 10px;
    padding: 6px 8px;
  }

  .empty-requests {
    padding: 32px 12px;
  }

  .empty-requests h3 {
    font-size: 14px;
  }

  .empty-requests p {
    font-size: 11px;
  }
}
</style>
