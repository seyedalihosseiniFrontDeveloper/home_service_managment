<template>
  <q-page class="requests-page" dir="rtl">
    <div class="requests-container">
      <section class="page-header">
        <div class="header-content">
          <div class="header-icon">
            <q-icon name="receipt_long" size="30px" />
          </div>

          <div class="header-text">
            <h1>درخواست‌های من</h1>
            <p>
              در این بخش می‌توانید درخواست‌های ثبت‌شده خود را مدیریت و پیگیری
              کنید.
            </p>
          </div>
        </div>

        <q-btn
          unelevated
          color="primary"
          icon="add"
          label="ثبت درخواست جدید"
          to="/customer/requestCreate"
          class="create-request-btn"
          no-caps
        />
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon total">
            <q-icon name="description" />
          </div>
          <div class="stat-info">
            <span>کل درخواست‌ها</span>
            <strong>{{ myRequests.length }}</strong>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon pending">
            <q-icon name="schedule" />
          </div>
          <div class="stat-info">
            <span>در انتظار تخصیص</span>
            <strong>{{ countByStatus("pending") }}</strong>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon progress">
            <q-icon name="engineering" />
          </div>
          <div class="stat-info">
            <span>در حال انجام</span>
            <strong>{{ countByStatus("in_progress") }}</strong>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon completed">
            <q-icon name="check_circle" />
          </div>
          <div class="stat-info">
            <span>تکمیل‌شده</span>
            <strong>{{ countByStatus("completed") }}</strong>
          </div>
        </div>
      </section>

      <section class="filter-section">
        <div class="filter-header">
          <div>
            <h2>فهرست درخواست‌ها</h2>
            <p>درخواست موردنظر خود را جستجو یا فیلتر کنید.</p>
          </div>

          <div class="result-count">
            <q-icon name="filter_list" />
            <span>{{ filteredRequests.length }} درخواست</span>
          </div>
        </div>

        <div class="filters-grid">
          <q-input
            v-model="search"
            outlined
            clearable
            class="filter-input"
            placeholder="جستجو بر اساس شماره درخواست یا آدرس..."
          >
            <template #prepend>
              <q-icon name="search" color="grey-6" />
            </template>
          </q-input>

          <q-select
            v-model="statusFilter"
            :options="statusOptions"
            outlined
            clearable
            emit-value
            map-options
            class="filter-select"
            placeholder="همه وضعیت‌ها"
            dropdown-icon="keyboard_arrow_down"
          >
            <template #prepend>
              <q-icon name="tune" color="grey-6" />
            </template>
          </q-select>
        </div>
      </section>

      <section v-if="filteredRequests.length" class="requests-grid">
        <q-card
          v-for="request in filteredRequests"
          :key="request.id"
          flat
          bordered
          class="request-card"
        >
          <q-card-section class="request-card-content">
            <div class="request-card-header">
              <div class="request-number">
                <div class="request-number-icon">
                  <q-icon name="receipt" />
                </div>

                <div>
                  <span class="request-number-label">شماره درخواست</span>
                  <strong>{{ request.id }}</strong>
                </div>
              </div>

              <div class="status-badge" :class="`status-${request.status}`">
                <q-icon :name="getStatus(request.status).icon" />
                <span>{{ getStatus(request.status).label }}</span>
              </div>
            </div>

            <q-separator class="card-divider" />

            <div class="request-details">
              <div class="detail-item">
                <div class="detail-icon service-icon">
                  <q-icon name="home_repair_service" />
                </div>

                <div class="detail-content">
                  <span>نوع خدمت</span>
                  <strong>{{ getServiceLabel(request.serviceType) }}</strong>
                </div>
              </div>

              <div class="detail-item">
                <div class="detail-icon address-icon">
                  <q-icon name="location_on" />
                </div>

                <div class="detail-content">
                  <span>آدرس محل ارائه خدمت</span>
                  <strong class="address-text">
                    {{ request.address || "آدرسی ثبت نشده است" }}
                  </strong>
                </div>
              </div>

              <div class="detail-item">
                <div class="detail-icon date-icon">
                  <q-icon name="calendar_month" />
                </div>

                <div class="detail-content">
                  <span>تاریخ ثبت درخواست</span>
                  <strong>{{ formatDate(request.createdAt) }}</strong>
                </div>
              </div>
            </div>
          </q-card-section>

          <q-card-actions class="request-card-footer">
            <span class="footer-hint">
              <q-icon name="info_outline" />
              برای مشاهده اطلاعات بیشتر وارد جزئیات شوید.
            </span>

            <q-btn
              unelevated
              color="primary"
              label="مشاهده جزئیات"
              icon-left="visibility"
              class="details-btn"
              no-caps
              @click="showRequestDetails(request)"
            />
          </q-card-actions>
        </q-card>
      </section>

      <section v-else class="empty-state">
        <div class="empty-icon">
          <q-icon :name="search || statusFilter ? 'search_off' : 'inbox'" />
        </div>

        <h3>
          {{
            search || statusFilter
              ? "درخواستی با این مشخصات پیدا نشد"
              : "هنوز درخواستی ثبت نکرده‌اید"
          }}
        </h3>

        <p>
          {{
            search || statusFilter
              ? "لطفاً عبارت جستجو یا فیلتر وضعیت را تغییر دهید."
              : "برای استفاده از خدمات، اولین درخواست خود را ثبت کنید."
          }}
        </p>

        <div class="empty-actions">
          <q-btn
            v-if="search || statusFilter"
            outline
            color="primary"
            label="حذف فیلترها"
            icon="refresh"
            no-caps
            @click="clearFilters"
          />

          <q-btn
            v-else
            unelevated
            color="primary"
            label="ثبت اولین درخواست"
            icon="add"
            to="/customer/requests/create"
            no-caps
          />
        </div>
      </section>
    </div>

    <q-dialog
      v-model="detailsDialog"
      persistent
      transition-show="scale"
      transition-hide="scale"
    >
      <q-card class="details-dialog" dir="rtl">
        <q-card-section class="dialog-header">
          <div class="dialog-header-content">
            <div class="dialog-header-icon">
              <q-icon name="description" size="26px" />
            </div>

            <div class="dialog-header-text">
              <div class="dialog-title">جزئیات درخواست</div>
              <div class="dialog-subtitle">
                اطلاعات کامل درخواست ثبت‌شده شما
              </div>
            </div>
          </div>

          <q-btn
            round
            flat
            dense
            icon="close"
            color="grey-7"
            @click="closeDetails"
          />
        </q-card-section>

        <q-separator />

        <q-card-section v-if="selectedRequest" class="dialog-body">
          <div class="dialog-request-summary">
            <div>
              <span class="summary-label">شماره درخواست</span>
              <strong class="request-id">
                {{ selectedRequest.id }}
              </strong>
            </div>

            <div
              class="status-badge"
              :class="`status-${selectedRequest.status}`"
            >
              <q-icon :name="getStatus(selectedRequest.status).icon" />
              {{ getStatus(selectedRequest.status).label }}
            </div>
          </div>

          <!-- Service Information -->
          <div class="dialog-section">
            <div class="dialog-section-title">
              <q-icon name="home_repair_service" />
              اطلاعات خدمت
            </div>

            <div class="dialog-info-grid">
              <div class="dialog-info-item">
                <span>نوع خدمت</span>
                <strong>
                  {{ getServiceLabel(selectedRequest.serviceType) }}
                </strong>
              </div>

              <div class="dialog-info-item">
                <span>تاریخ ثبت</span>
                <strong>
                  {{ formatDate(selectedRequest.createdAt) }}
                </strong>
              </div>
            </div>
          </div>

          <div class="dialog-section">
            <div class="dialog-section-title">
              <q-icon name="location_on" />
              محل ارائه خدمت
            </div>

            <div class="dialog-address">
              <q-icon name="place" size="22px" />
              <span>
                {{ selectedRequest.address || "آدرسی ثبت نشده است" }}
              </span>
            </div>
          </div>

          <div class="dialog-section">
            <div class="dialog-section-title">
              <q-icon name="subject" />
              توضیحات درخواست
            </div>

            <div class="dialog-description">
              <template v-if="selectedRequest.description">
                {{ selectedRequest.description }}
              </template>

              <span v-else class="empty-description">
                توضیحاتی برای این درخواست ثبت نشده است.
              </span>
            </div>
          </div>

          <div
            v-if="
              selectedRequest.customerName || selectedRequest.customerMobile
            "
            class="dialog-section"
          >
            <div class="dialog-section-title">
              <q-icon name="person" />
              اطلاعات مشتری
            </div>

            <div class="dialog-info-grid">
              <div v-if="selectedRequest.customerName" class="dialog-info-item">
                <span>نام مشتری</span>
                <strong>{{ selectedRequest.customerName }}</strong>
              </div>

              <div
                v-if="selectedRequest.customerMobile"
                class="dialog-info-item"
              >
                <span>شماره تماس</span>
                <strong dir="ltr">
                  {{ selectedRequest.customerMobile }}
                </strong>
              </div>
            </div>
          </div>

          <div v-if="selectedRequest.technicianName" class="dialog-section">
            <div class="dialog-section-title">
              <q-icon name="engineering" />
              اطلاعات اوستاکار
            </div>

            <div class="dialog-info-grid">
              <div class="dialog-info-item">
                <span>نام اوستاکار</span>
                <strong>
                  {{ selectedRequest.technicianName }}
                </strong>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-actions class="dialog-footer">
          <q-btn
            unelevated
            color="primary"
            icon="check"
            label="متوجه شدم"
            no-caps
            class="dialog-close-btn"
            @click="closeDetails"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useAppStore } from "@/store";
import { StatusInfo } from "@/types/types";
import { initializeStorage } from "@/services/localStorage";

const store = useAppStore();

const search = ref("");
const detailsDialog = ref(false);

const selectedRequest = ref<any>(null);
const statusFilter = ref<string | null>(null);

const statusOptions = [
  { label: "در انتظار تخصیص", value: "pending" },
  { label: "تخصیص داده شده", value: "assigned" },
  { label: "در حال انجام", value: "in_progress" },
  { label: "تکمیل شده", value: "completed" },
  { label: "لغو شده", value: "cancelled" },
];

const myRequests = computed(() => {
  return store.getters["requests/myRequests"];
});

const filteredRequests = computed(() => {
  const query = search.value.trim().toLowerCase();

  return myRequests.value.filter((request) => {
    const requestId = String(request.id ?? "").toLowerCase();
    const address = String(request.address ?? "").toLowerCase();

    const matchesSearch =
      !query || requestId.includes(query) || address.includes(query);

    const matchesStatus =
      !statusFilter.value || request.status === statusFilter.value;

    return matchesSearch && matchesStatus;
  });
});

const countByStatus = (status: string): number => {
  return myRequests.value.filter((request) => request.status === status).length;
};

const getStatus = (status: string): StatusInfo => {
  const statuses: Record<string, StatusInfo> = {
    pending: {
      label: "در انتظار تخصیص",
      color: "warning",
      icon: "schedule",
    },
    assigned: {
      label: "تخصیص داده شده",
      color: "info",
      icon: "assignment_ind",
    },
    in_progress: {
      label: "در حال انجام",
      color: "primary",
      icon: "engineering",
    },
    completed: {
      label: "تکمیل شده",
      color: "positive",
      icon: "check_circle",
    },
    cancelled: {
      label: "لغو شده",
      color: "negative",
      icon: "cancel",
    },
  };

  return (
    statuses[status] ?? {
      label: "نامشخص",
      color: "grey",
      icon: "help",
    }
  );
};

const getServiceLabel = (serviceType: string): string => {
  const services: Record<string, string> = {
    plumbing: "لوله‌کشی",
    electrical: "برق‌کاری",
    cleaning: "نظافت",
    air_conditioning: "سرویس کولر گازی",
  };

  return services[serviceType] ?? "سایر خدمات";
};

const formatDate = (date: string): string => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
};

const clearFilters = () => {
  search.value = "";
  statusFilter.value = null;
};

const showRequestDetails = (request: any) => {
  selectedRequest.value = request;
  detailsDialog.value = true;
};

const closeDetails = () => {
  detailsDialog.value = false;
  selectedRequest.value = null;
};

onMounted(async () => {
  initializeStorage();

  await store.dispatch("auth/INITIALIZE_AUTH");
  await store.dispatch("requests/INITIALIZE_REQUESTS");
});
</script>

<style lang="scss" scoped>
.requests-page {
  min-height: 100vh;
  padding: 32px 24px;
  background: #f7f8fc;
}

.requests-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.header-icon {
  width: 58px;
  height: 58px;
  min-width: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  color: #244cff;
  background: #e9edff;
}

.header-text {
  min-width: 0;

  h1 {
    margin: 0 0 8px;
    color: #1e293b;
    font-size: 24px;
    font-weight: 800;
  }

  p {
    margin: 0;
    color: #8490a3;
    font-size: 13px;
    line-height: 1.8;
  }
}

.create-request-btn {
  min-height: 46px;
  padding: 0 18px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 32px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 0;
  padding: 22px 20px;
  background: #fff;
  border: 1px solid #edf0f5;
  border-radius: 16px;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(30, 41, 59, 0.06);
  }
}

.stat-icon {
  width: 48px;
  height: 48px;
  min-width: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  font-size: 24px;

  &.total {
    color: #244cff;
    background: #edf0ff;
  }

  &.pending {
    color: #d58a12;
    background: #fff5df;
  }

  &.progress {
    color: #1685d5;
    background: #e9f5ff;
  }

  &.completed {
    color: #159b68;
    background: #e5f8ef;
  }
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;

  span {
    color: #8490a3;
    font-size: 12px;
    white-space: nowrap;
  }

  strong {
    color: #1e293b;
    font-size: 25px;
    font-weight: 800;
    line-height: 1;
  }
}

.filter-section {
  margin-bottom: 24px;
  padding: 24px;
  background: #fff;
  border: 1px solid #edf0f5;
  border-radius: 18px;
}

.filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;

  h2 {
    margin: 0 0 7px;
    color: #1e293b;
    font-size: 17px;
    font-weight: 800;
  }

  p {
    margin: 0;
    color: #94a0b2;
    font-size: 12px;
  }
}

.result-count {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  color: #64748b;
  background: #f5f7fb;
  border-radius: 10px;
  font-size: 12px;
  white-space: nowrap;
}

.filters-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr);
  gap: 16px;
}

.filter-input,
.filter-select {
  min-width: 0;
}

.requests-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.request-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #edf0f5;
  border-radius: 18px;
  background: #fff;
  transition: all 0.25s ease;

  &:hover {
    border-color: #d6ddff;
    box-shadow: 0 12px 30px rgba(36, 76, 255, 0.07);
    transform: translateY(-3px);
  }
}

.request-card-content {
  padding: 22px;
}

.request-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.request-number {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.request-number-icon {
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

.request-number-label {
  display: block;
  margin-bottom: 5px;
  color: #94a0b2;
  font-size: 11px;
}

.request-number strong {
  display: block;
  color: #263449;
  font-size: 14px;
  font-weight: 800;
  direction: ltr;
  text-align: right;
  overflow-wrap: anywhere;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 11px;
  border-radius: 9px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;

  &.status-pending {
    color: #b77910;
    background: #fff5df;
  }

  &.status-assigned {
    color: #1976b9;
    background: #e9f5ff;
  }

  &.status-in_progress {
    color: #244cff;
    background: #edf0ff;
  }

  &.status-completed {
    color: #16845b;
    background: #e5f8ef;
  }

  &.status-cancelled {
    color: #d04444;
    background: #fff0f0;
  }
}

.card-divider {
  margin: 20px 0;
  background: #f0f2f6;
}

.request-details {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.detail-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 18px;

  &.service-icon {
    color: #244cff;
    background: #edf0ff;
  }

  &.address-icon {
    color: #e18b31;
    background: #fff4e8;
  }

  &.date-icon {
    color: #159b68;
    background: #e5f8ef;
  }
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding-top: 2px;

  span {
    color: #94a0b2;
    font-size: 11px;
  }

  strong {
    color: #334155;
    font-size: 13px;
    font-weight: 700;
    line-height: 1.8;
    overflow-wrap: anywhere;
  }

  .address-text {
    font-weight: 500;
  }
}

.request-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 64px;
  padding: 10px 20px;
  background: #fafbfe;
  border-top: 1px solid #f0f2f6;
}

.footer-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #94a0b2;
  font-size: 10px;
  line-height: 1.8;
}

.details-btn {
  flex-shrink: 0;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 340px;
  padding: 40px 20px;
  background: #fff;
  border: 1px dashed #dce2ed;
  border-radius: 18px;
  text-align: center;
}

.empty-icon {
  width: 85px;
  height: 85px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: #244cff;
  background: #edf0ff;
  border-radius: 25px;
  font-size: 42px;
}

.empty-state h3 {
  margin: 0 0 10px;
  color: #263449;
  font-size: 17px;
  font-weight: 800;
}

.empty-state p {
  max-width: 400px;
  margin: 0;
  color: #94a0b2;
  font-size: 13px;
  line-height: 2;
}

.empty-actions {
  margin-top: 22px;
}

.details-dialog {
  width: 100%;
  max-width: 650px;
  max-height: 90vh;
  overflow: hidden;
  border-radius: 22px;
  background: #fff;
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px;
  background: #fafbff;
}

.dialog-header-content {
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
}

.dialog-header-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  min-width: 48px;
  color: #244cff;
  background: #e9edff;
  border-radius: 15px;
}

.dialog-header-text {
  min-width: 0;
}

.dialog-title {
  color: #1e293b;
  font-size: 17px;
  font-weight: 800;
  margin-bottom: 5px;
}

.dialog-subtitle {
  color: #94a0b2;
  font-size: 11px;
}

.dialog-body {
  padding: 22px 24px;
  max-height: calc(90vh - 155px);
  overflow-y: auto;
}

.dialog-request-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px;
  margin-bottom: 22px;
  background: #f7f8fc;
  border: 1px solid #edf0f5;
  border-radius: 14px;
}

.summary-label {
  display: block;
  color: #94a0b2;
  font-size: 11px;
  margin-bottom: 7px;
}

.request-id {
  display: block;
  color: #263449;
  font-size: 15px;
  direction: ltr;
  text-align: right;
}

.dialog-section {
  margin-bottom: 22px;

  &:last-child {
    margin-bottom: 0;
  }
}

.dialog-section-title {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 13px;
  color: #263449;
  font-size: 13px;
  font-weight: 800;

  .q-icon {
    color: #244cff;
    font-size: 19px;
  }
}

.dialog-info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dialog-info-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 14px;
  background: #fafbfe;
  border: 1px solid #edf0f5;
  border-radius: 12px;

  span {
    color: #94a0b2;
    font-size: 11px;
  }

  strong {
    color: #334155;
    font-size: 13px;
    font-weight: 700;
    line-height: 1.8;
    overflow-wrap: anywhere;
  }
}

.dialog-address {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 15px;
  color: #475569;
  background: #fff9f1;
  border: 1px solid #ffecd3;
  border-radius: 12px;
  font-size: 13px;
  line-height: 2;

  .q-icon {
    flex-shrink: 0;
    color: #e18b31;
  }
}

.dialog-description {
  padding: 16px;
  color: #475569;
  background: #f7f8fc;
  border: 1px solid #edf0f5;
  border-radius: 12px;
  font-size: 13px;
  line-height: 2.2;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.empty-description {
  color: #94a0b2;
  font-size: 12px;
}

.dialog-footer {
  justify-content: flex-start;
  padding: 15px 24px;
  background: #fafbff;
}

.dialog-close-btn {
  min-width: 130px;
  min-height: 42px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 700;
}

@media (max-width: 600px) {
  .details-dialog {
    width: calc(100vw - 24px);
    max-width: none;
    max-height: 88vh;
    border-radius: 18px;
  }

  .dialog-header {
    padding: 17px;
  }

  .dialog-header-icon {
    width: 42px;
    height: 42px;
    min-width: 42px;
    border-radius: 12px;
  }

  .dialog-title {
    font-size: 15px;
  }

  .dialog-subtitle {
    font-size: 10px;
  }

  .dialog-body {
    padding: 17px;
    max-height: calc(88vh - 145px);
  }

  .dialog-request-summary {
    align-items: flex-start;
    flex-direction: column;
    padding: 13px;
  }

  .dialog-info-grid {
    grid-template-columns: 1fr;
    gap: 9px;
  }

  .dialog-info-item {
    padding: 12px;
  }

  .dialog-footer {
    padding: 12px 17px;
  }

  .dialog-close-btn {
    width: 100%;
  }
}

@media (max-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .requests-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .requests-page {
    padding: 24px 16px;
  }

  .page-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
    margin-bottom: 24px;
  }

  .create-request-btn {
    width: 100%;
  }

  .header-icon {
    width: 50px;
    height: 50px;
    min-width: 50px;
    border-radius: 15px;
  }

  .header-text h1 {
    font-size: 21px;
  }

  .header-text p {
    font-size: 12px;
  }

  .filter-section {
    padding: 18px;
  }

  .filters-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .request-card-content {
    padding: 18px;
  }
}

@media (max-width: 480px) {
  .requests-page {
    padding: 18px 12px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 22px;
  }

  .stat-card {
    gap: 10px;
    padding: 14px 10px;
    border-radius: 13px;
  }

  .stat-icon {
    width: 38px;
    height: 38px;
    min-width: 38px;
    border-radius: 11px;
    font-size: 20px;
  }

  .stat-info {
    gap: 6px;

    span {
      font-size: 10px;
      white-space: normal;
    }

    strong {
      font-size: 21px;
    }
  }

  .filter-section {
    padding: 15px;
    border-radius: 14px;
  }

  .filter-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .filter-header h2 {
    font-size: 15px;
  }

  .result-count {
    align-self: flex-start;
  }

  .request-card {
    border-radius: 14px;
  }

  .request-card-content {
    padding: 15px;
  }

  .request-card-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .status-badge {
    align-self: flex-start;
  }

  .request-card-footer {
    align-items: stretch;
    flex-direction: column;
    padding: 13px 15px;
  }

  .footer-hint {
    font-size: 10px;
  }

  .details-btn {
    width: 100%;
    min-height: 40px;
  }

  .empty-state {
    min-height: 290px;
    padding: 30px 16px;
  }

  .empty-state h3 {
    font-size: 15px;
  }
}
</style>
