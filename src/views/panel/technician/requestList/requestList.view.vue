<template>
  <q-page class="technician-requests" dir="rtl">
    <div class="page-container">
      <!-- Page Header -->
      <section class="page-header">
        <div>
          <div class="page-eyebrow">
            <q-icon name="engineering" />
            پنل اوستاکار
          </div>

          <h1>درخواست‌های ارجاع‌شده</h1>
          <p>
            در این بخش می‌توانید درخواست‌های کاری خود را مشاهده و بررسی کنید.
          </p>
        </div>

        <div class="header-total">
          <span>مجموع درخواست‌ها</span>
          <strong>{{ assignedRequests.length }}</strong>
        </div>
      </section>

      <!-- Statistics -->
      <section class="summary-grid">
        <div class="summary-card">
          <div class="summary-icon all-icon">
            <q-icon name="assignment" />
          </div>
          <div>
            <span>همه درخواست‌ها</span>
            <strong>{{ assignedRequests.length }}</strong>
          </div>
        </div>

        <div class="summary-card">
          <div class="summary-icon waiting-icon">
            <q-icon name="schedule" />
          </div>
          <div>
            <span>در انتظار شروع</span>
            <strong>{{ waitingCount }}</strong>
          </div>
        </div>

        <div class="summary-card">
          <div class="summary-icon progress-icon">
            <q-icon name="engineering" />
          </div>
          <div>
            <span>در حال انجام</span>
            <strong>{{ inProgressCount }}</strong>
          </div>
        </div>

        <div class="summary-card">
          <div class="summary-icon completed-icon">
            <q-icon name="task_alt" />
          </div>
          <div>
            <span>تکمیل‌شده</span>
            <strong>{{ completedCount }}</strong>
          </div>
        </div>
      </section>

      <!-- Filters -->
      <section class="filter-card">
        <div class="filter-heading">
          <div class="filter-title">
            <q-icon name="tune" size="20px" />
            <strong>جستجو و فیلتر درخواست‌ها</strong>
          </div>

          <q-btn
            v-if="search || selectedStatus !== 'all'"
            flat
            dense
            color="negative"
            icon="restart_alt"
            label="حذف فیلترها"
            @click="resetFilters"
          />
        </div>

        <div class="filter-fields">
          <q-input
            v-model="search"
            outlined
            dense
            clearable
            placeholder="جستجو با شناسه، نام مشتری یا آدرس..."
            class="search-input"
          >
            <template #prepend>
              <q-icon name="search" color="grey-6" />
            </template>
          </q-input>

          <q-select
            v-model="selectedStatus"
            outlined
            dense
            emit-value
            map-options
            :options="statusOptions"
            option-label="label"
            option-value="value"
            class="status-select"
            placeholder="وضعیت درخواست"
          >
            <template #prepend>
              <q-icon name="filter_list" color="grey-6" />
            </template>
          </q-select>
        </div>

        <div class="filter-result">
          <span>
            نمایش <strong>{{ filteredRequests.length }}</strong> درخواست از
            <strong>{{ assignedRequests.length }}</strong> درخواست
          </span>
        </div>
      </section>

      <!-- Requests -->
      <section class="requests-section">
        <div class="requests-heading">
          <h2>لیست درخواست‌ها</h2>
          <span>{{ filteredRequests.length }} مورد</span>
        </div>

        <div v-if="filteredRequests.length" class="requests-grid">
          <article
            v-for="request in filteredRequests"
            :key="request.id"
            class="request-card"
          >
            <div class="card-header">
              <div class="service-info">
                <div class="service-icon">
                  <q-icon
                    :name="getServiceIcon(request.serviceType)"
                    size="25px"
                  />
                </div>

                <div>
                  <h3>{{ getServiceLabel(request.serviceType) }}</h3>
                  <span class="request-code">{{ request.id }}</span>
                </div>
              </div>

              <q-badge
                rounded
                class="status-badge"
                :class="`status-${request.status}`"
              >
                {{ getStatusLabel(request.status) }}
              </q-badge>
            </div>

            <div class="card-divider"></div>

            <div class="customer-info">
              <div class="info-row">
                <div class="info-icon">
                  <q-icon name="person_outline" />
                </div>
                <div>
                  <span>نام مشتری</span>
                  <strong>{{ request.customerName || "ثبت نشده" }}</strong>
                </div>
              </div>

              <div class="info-row">
                <div class="info-icon">
                  <q-icon name="phone" />
                </div>
                <div>
                  <span>شماره تماس</span>
                  <strong>{{ request.customerMobile || "ثبت نشده" }}</strong>
                </div>
              </div>

              <div class="info-row address-row">
                <div class="info-icon">
                  <q-icon name="location_on" />
                </div>
                <div>
                  <span>آدرس محل انجام کار</span>
                  <strong>{{ request.address || "آدرس ثبت نشده است" }}</strong>
                </div>
              </div>

              <div class="info-row">
                <div class="info-icon">
                  <q-icon name="calendar_today" />
                </div>
                <div>
                  <span>تاریخ ثبت درخواست</span>
                  <strong>{{ formatDate(request.createdAt) }}</strong>
                </div>
              </div>
            </div>

            <div class="card-footer">
              <div class="footer-status">
                <span
                  class="status-dot"
                  :class="`dot-${request.status}`"
                ></span>
                <span>{{ getStatusLabel(request.status) }}</span>
              </div>

              <q-btn
                unelevated
                color="primary"
                label="مشاهده جزئیات"
                icon-left="arrow_back"
                class="detail-btn"
                @click="openRequest(request)"
              />
            </div>
          </article>
        </div>

        <!-- Empty State -->
        <div v-else class="empty-state">
          <div class="empty-icon">
            <q-icon
              :name="
                search || selectedStatus !== 'all' ? 'search_off' : 'assignment'
              "
              size="48px"
            />
          </div>

          <h3>
            {{
              search || selectedStatus !== "all"
                ? "درخواستی با این مشخصات پیدا نشد"
                : "هنوز درخواستی به شما ارجاع نشده است"
            }}
          </h3>

          <p>
            {{
              search || selectedStatus !== "all"
                ? "عبارت جستجو یا فیلتر وضعیت را تغییر دهید."
                : "پس از ارجاع درخواست جدید، اطلاعات آن در این قسمت نمایش داده می‌شود."
            }}
          </p>

          <q-btn
            v-if="search || selectedStatus !== 'all'"
            outline
            color="primary"
            label="پاک کردن فیلترها"
            icon="restart_alt"
            @click="resetFilters"
          />
        </div>
      </section>
    </div>

    <!-- Request Details Dialog -->
    <q-dialog v-model="detailsDialog" position="standard">
      <q-card v-if="selectedRequest" class="details-dialog" dir="rtl">
        <q-card-section class="dialog-header">
          <div>
            <div class="dialog-eyebrow">جزئیات درخواست</div>
            <h3>{{ getServiceLabel(selectedRequest.serviceType) }}</h3>
            <span>{{ selectedRequest.id }}</span>
          </div>

          <q-btn flat round dense icon="close" color="grey-7" v-close-popup />
        </q-card-section>

        <q-separator />

        <q-card-section class="dialog-content">
          <div class="dialog-status">
            <span>وضعیت فعلی درخواست</span>
            <q-badge
              rounded
              class="status-badge"
              :class="`status-${selectedRequest.status}`"
            >
              {{ getStatusLabel(selectedRequest.status) }}
            </q-badge>
          </div>

          <div class="dialog-info-grid">
            <div class="dialog-info-item">
              <span>نام مشتری</span>
              <strong>{{ selectedRequest.customerName || "ثبت نشده" }}</strong>
            </div>

            <div class="dialog-info-item">
              <span>شماره تماس</span>
              <strong>{{
                selectedRequest.customerMobile || "ثبت نشده"
              }}</strong>
            </div>

            <div class="dialog-info-item">
              <span>نوع خدمت</span>
              <strong>{{
                getServiceLabel(selectedRequest.serviceType)
              }}</strong>
            </div>

            <div class="dialog-info-item">
              <span>تاریخ ثبت</span>
              <strong>{{ formatDate(selectedRequest.createdAt) }}</strong>
            </div>

            <div class="dialog-info-item full-width">
              <span>آدرس</span>
              <strong>{{ selectedRequest.address || "ثبت نشده" }}</strong>
            </div>

            <div class="dialog-info-item full-width">
              <span>توضیحات مشتری</span>
              <strong>
                {{ selectedRequest.description || "توضیحاتی ثبت نشده است." }}
              </strong>
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="left" class="dialog-actions">
          <q-btn outline color="grey-7" label="بستن" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script>
export default {
  name: "TechnicianRequestList",

  data() {
    return {
      search: "",
      selectedStatus: "all",
      detailsDialog: false,
      selectedRequest: null,

      statusOptions: [
        { label: "همه وضعیت‌ها", value: "all" },
        { label: "ارجاع‌شده", value: "assigned" },
        { label: "در انتظار", value: "pending" },
        { label: "در حال انجام", value: "in_progress" },
        { label: "تکمیل‌شده", value: "completed" },
        { label: "لغوشده", value: "cancelled" },
      ],
    };
  },

  computed: {
    users() {
      try {
        return JSON.parse(localStorage.getItem("home_service_users") || "[]");
      } catch {
        return [];
      }
    },

    assignedRequests() {
      const requests = this.$store.getters["requests/assignedRequests"] || [];

      return requests.map((request) => {
        const customer = this.users.find(
          (user) => user.id === request.customerId
        );

        return {
          ...request,
          customerName: customer?.fullName || "مشتری ناشناس",
          customerMobile: customer?.mobile || "ثبت نشده",
        };
      });
    },

    waitingCount() {
      return this.assignedRequests.filter((item) =>
        ["assigned", "pending"].includes(item.status)
      ).length;
    },

    inProgressCount() {
      return this.assignedRequests.filter(
        (item) => item.status === "in_progress"
      ).length;
    },

    completedCount() {
      return this.assignedRequests.filter((item) => item.status === "completed")
        .length;
    },

    filteredRequests() {
      const searchTerm = this.search.trim().toLowerCase();

      return [...this.assignedRequests]
        .filter((request) => {
          const matchesStatus =
            this.selectedStatus === "all" ||
            request.status === this.selectedStatus;

          const searchableValues = [
            request.id,
            request.customerName,
            request.customerMobile,
            request.address,
            this.getServiceLabel(request.serviceType),
          ];

          const matchesSearch =
            !searchTerm ||
            searchableValues.some((value) =>
              String(value || "")
                .toLowerCase()
                .includes(searchTerm)
            );

          return matchesStatus && matchesSearch;
        })
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
        );
    },
  },

  methods: {
    resetFilters() {
      this.search = "";
      this.selectedStatus = "all";
    },

    openRequest(request) {
      this.selectedRequest = request;
      this.detailsDialog = true;
    },

    getServiceLabel(type) {
      const labels = {
        plumbing: "لوله‌کشی",
        electrical: "برق‌کاری",
        cleaning: "نظافت",
        air_conditioning: "تعمیر کولر",
      };

      return labels[type] || "سایر خدمات";
    },

    getServiceIcon(type) {
      const icons = {
        plumbing: "plumbing",
        electrical: "electrical_services",
        cleaning: "cleaning_services",
        air_conditioning: "ac_unit",
      };

      return icons[type] || "home_repair_service";
    },

    getStatusLabel(status) {
      const labels = {
        pending: "در انتظار",
        assigned: "ارجاع‌شده",
        in_progress: "در حال انجام",
        completed: "تکمیل‌شده",
        cancelled: "لغوشده",
      };

      return labels[status] || "نامشخص";
    },

    formatDate(value) {
      if (!value) return "نامشخص";

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) return "نامشخص";

      return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(date);
    },
  },
};
</script>

<style scoped>
.technician-requests {
  min-height: 100%;
  padding: 28px;
  background: #f5f7fb;
}

.page-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
}

.page-eyebrow {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 10px;
  color: #315cff;
  font-size: 12px;
  font-weight: 700;
}

.page-header h1 {
  margin: 0 0 9px;
  color: #202b42;
  font-size: 25px;
  font-weight: 800;
}

.page-header p {
  margin: 0;
  color: #8791a3;
  font-size: 13px;
  line-height: 1.8;
}

.header-total {
  min-width: 145px;
  padding: 17px 22px;
  border: 1px solid #e9edff;
  border-radius: 14px;
  background: #fff;
  text-align: center;
}

.header-total span {
  display: block;
  margin-bottom: 8px;
  color: #8791a3;
  font-size: 11px;
}

.header-total strong {
  color: #315cff;
  font-size: 27px;
  font-weight: 800;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 23px;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 19px;
  border: 1px solid #edf0f6;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 5px 18px rgba(20, 35, 90, 0.03);
}

.summary-icon {
  width: 47px;
  height: 47px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 13px;
  font-size: 23px;
}

.all-icon {
  color: #315cff;
  background: #edf1ff;
}

.waiting-icon {
  color: #e99a24;
  background: #fff5e5;
}

.progress-icon {
  color: #8c62dc;
  background: #f3edff;
}

.completed-icon {
  color: #22a576;
  background: #e8f8f1;
}

.summary-card span {
  display: block;
  margin-bottom: 7px;
  color: #8791a3;
  font-size: 11px;
}

.summary-card strong {
  color: #25334b;
  font-size: 23px;
  font-weight: 800;
}

.filter-card {
  margin-bottom: 23px;
  padding: 22px;
  border: 1px solid #edf0f6;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 5px 18px rgba(20, 35, 90, 0.03);
}

.filter-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.filter-title {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #26344c;
  font-size: 14px;
}

.filter-title .q-icon {
  color: #315cff;
}

.filter-fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 14px;
}

.search-input,
.status-select {
  width: 100%;
}

.filter-result {
  margin-top: 14px;
  color: #929bad;
  font-size: 11px;
}

.filter-result strong {
  color: #315cff;
}

.requests-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.requests-heading h2 {
  margin: 0;
  color: #25334b;
  font-size: 17px;
  font-weight: 800;
}

.requests-heading > span {
  padding: 6px 12px;
  color: #315cff;
  border-radius: 8px;
  background: #edf1ff;
  font-size: 11px;
  font-weight: 700;
}

.requests-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 17px;
}

.request-card {
  min-width: 0;
  padding: 21px;
  border: 1px solid #edf0f6;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 5px 18px rgba(20, 35, 90, 0.035);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.request-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(20, 35, 90, 0.07);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.service-info {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.service-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: #315cff;
  border-radius: 14px;
  background: #eff2ff;
}

.service-info h3 {
  margin: 0 0 7px;
  color: #26344c;
  font-size: 14px;
  font-weight: 800;
}

.request-code {
  color: #9aa3b3;
  font-size: 11px;
  direction: ltr;
  display: inline-block;
}

.status-badge {
  padding: 7px 10px;
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 700;
}

.status-assigned,
.status-pending {
  color: #bd7a13;
  background: #fff3dc;
}

.status-in_progress {
  color: #6951bd;
  background: #f0eaff;
}

.status-completed {
  color: #16835d;
  background: #e4f7ef;
}

.status-cancelled {
  color: #c34848;
  background: #ffebeb;
}

.card-divider {
  height: 1px;
  margin: 18px 0;
  background: #f0f2f7;
}

.customer-info {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 19px 14px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
}

.info-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: #7385b9;
  border-radius: 10px;
  background: #f3f5fb;
  font-size: 17px;
}

.info-row > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.info-row span {
  color: #9aa3b3;
  font-size: 10px;
}

.info-row strong {
  overflow-wrap: anywhere;
  color: #34415a;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.8;
}

.address-row {
  grid-column: 1 / -1;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #f0f2f7;
}

.footer-status {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #8791a3;
  font-size: 11px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #9ba4b5;
}

.dot-assigned,
.dot-pending {
  background: #e9a43c;
}

.dot-in_progress {
  background: #8969db;
}

.dot-completed {
  background: #28a879;
}

.dot-cancelled {
  background: #d65b5b;
}

.detail-btn {
  min-height: 38px;
  padding: 0 13px;
  border-radius: 9px;
  font-size: 11px;
  font-weight: 700;
}

.empty-state {
  padding: 65px 20px;
  border: 1px solid #edf0f6;
  border-radius: 16px;
  background: #fff;
  text-align: center;
}

.empty-icon {
  width: 85px;
  height: 85px;
  display: grid;
  place-items: center;
  margin: 0 auto 18px;
  color: #94a4ca;
  border-radius: 25px;
  background: #f0f3fb;
}

.empty-state h3 {
  margin: 0 0 10px;
  color: #34415a;
  font-size: 16px;
  font-weight: 800;
}

.empty-state p {
  margin: 0 0 18px;
  color: #929bad;
  font-size: 12px;
  line-height: 1.9;
}

.details-dialog {
  width: 100%;
  max-width: 570px;
  border-radius: 17px;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 22px;
}

.dialog-eyebrow {
  margin-bottom: 8px;
  color: #315cff;
  font-size: 11px;
  font-weight: 700;
}

.dialog-header h3 {
  margin: 0 0 7px;
  color: #25334b;
  font-size: 17px;
  font-weight: 800;
}

.dialog-header span {
  color: #929bad;
  font-size: 11px;
}

.dialog-content {
  padding: 22px;
}

.dialog-status {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.dialog-status > span {
  color: #78849a;
  font-size: 12px;
}

.dialog-info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 17px;
}

.dialog-info-item {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.dialog-info-item span {
  color: #929bad;
  font-size: 11px;
}

.dialog-info-item strong {
  overflow-wrap: anywhere;
  color: #34415a;
  font-size: 12px;
  line-height: 1.9;
}

.dialog-info-item.full-width {
  grid-column: 1 / -1;
}

.dialog-actions {
  padding: 0 22px 20px;
}

.dialog-actions .q-btn {
  border-radius: 9px;
}

@media (max-width: 1024px) {
  .technician-requests {
    padding: 20px;
  }

  .summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .requests-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .technician-requests {
    padding: 13px;
  }

  .page-header {
    align-items: stretch;
    flex-direction: column;
    gap: 15px;
  }

  .page-header h1 {
    font-size: 19px;
  }

  .page-header p {
    font-size: 11px;
  }

  .header-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    text-align: right;
  }

  .header-total span {
    margin: 0;
  }

  .header-total strong {
    font-size: 21px;
  }

  .summary-grid {
    gap: 10px;
    margin-bottom: 16px;
  }

  .summary-card {
    gap: 9px;
    padding: 13px 10px;
    border-radius: 12px;
  }

  .summary-icon {
    width: 38px;
    height: 38px;
    font-size: 19px;
  }

  .summary-card span {
    font-size: 10px;
  }

  .summary-card strong {
    font-size: 20px;
  }

  .filter-card {
    padding: 16px 12px;
    margin-bottom: 18px;
  }

  .filter-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .filter-title {
    font-size: 12px;
  }

  .filter-fields {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .requests-heading h2 {
    font-size: 15px;
  }

  .requests-grid {
    gap: 12px;
  }

  .request-card {
    padding: 16px 13px;
    border-radius: 14px;
  }

  .service-icon {
    width: 41px;
    height: 41px;
  }

  .service-info h3 {
    font-size: 12px;
  }

  .status-badge {
    padding: 6px 8px;
    font-size: 9px;
  }

  .customer-info {
    gap: 16px 9px;
  }

  .info-icon {
    width: 30px;
    height: 30px;
  }

  .info-row strong {
    font-size: 10px;
  }

  .detail-btn {
    min-height: 36px;
    padding: 0 9px;
    font-size: 10px;
  }

  .empty-state {
    padding: 45px 15px;
  }
}

@media (max-width: 360px) {
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .customer-info {
    grid-template-columns: 1fr;
  }

  .address-row {
    grid-column: auto;
  }

  .card-header {
    flex-wrap: wrap;
  }

  .card-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .detail-btn {
    width: 100%;
  }

  .dialog-info-grid {
    grid-template-columns: 1fr;
  }

  .dialog-info-item.full-width {
    grid-column: auto;
  }
}
</style>
