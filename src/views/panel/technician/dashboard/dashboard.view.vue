<template>
  <q-page class="technician-dashboard" dir="rtl">
    <div class="page-container">
      <!-- Welcome Header -->
      <section class="welcome-section">
        <div class="welcome-content">
          <div class="welcome-icon">
            <q-icon name="engineering" size="30px" />
          </div>

          <div>
            <div class="welcome-label">پنل مدیریت اوستاکار</div>
            <h1>سلام، {{ technicianName }} عزیز 👋</h1>
            <p>
              به پنل کاری خودت خوش آمدی. وضعیت فعالیت و درخواست‌هایت را بررسی
              کن.
            </p>
          </div>
        </div>

        <q-btn
          unelevated
          color="white"
          text-color="primary"
          icon="list_alt"
          label="مشاهده همه درخواست‌ها"
          class="welcome-action"
          @click="$router.push({ name: 'TechnicianRequestList' })"
        />
      </section>

      <!-- Statistics -->
      <section class="stats-grid">
        <div
          v-for="item in statistics"
          :key="item.key"
          class="stat-card"
          :class="`stat-${item.color}`"
        >
          <div class="stat-top">
            <div class="stat-icon">
              <q-icon :name="item.icon" size="23px" />
            </div>
            <span class="stat-label">{{ item.label }}</span>
          </div>

          <div class="stat-bottom">
            <strong>{{ item.value }}</strong>
            <span>{{ item.description }}</span>
          </div>
        </div>
      </section>

      <!-- Recent Requests -->
      <section class="content-card">
        <div class="section-header">
          <div>
            <h2>آخرین درخواست‌ها</h2>
            <p>آخرین درخواست‌های ارجاع‌شده به شما</p>
          </div>

          <q-btn
            flat
            color="primary"
            label="مشاهده همه"
            icon-left="arrow_back"
            class="view-all-btn"
            @click="$router.push({ name: 'TechnicianRequestList' })"
          />
        </div>

        <div v-if="recentRequests.length" class="recent-list">
          <div
            v-for="request in recentRequests"
            :key="request.id"
            class="request-item"
          >
            <div class="request-main">
              <div class="request-service-icon">
                <q-icon
                  :name="getServiceIcon(request.serviceType)"
                  size="23px"
                />
              </div>

              <div class="request-info">
                <div class="request-title-row">
                  <strong>{{ getServiceLabel(request.serviceType) }}</strong>
                  <span class="request-id">{{ request.id }}</span>
                </div>

                <div class="request-meta">
                  <span>
                    <q-icon name="person_outline" />
                    {{ request.customerName || "مشتری" }}
                  </span>

                  <span>
                    <q-icon name="calendar_today" />
                    {{ formatDate(request.createdAt) }}
                  </span>
                </div>

                <div class="request-address">
                  <q-icon name="location_on" />
                  {{ request.address || "آدرس ثبت نشده است" }}
                </div>
              </div>
            </div>

            <div class="request-actions">
              <q-badge
                rounded
                :class="`status-${request.status}`"
                class="status-badge"
              >
                {{ getStatusLabel(request.status) }}
              </q-badge>

              <q-btn
                round
                flat
                dense
                color="primary"
                icon="chevron_left"
                @click="openRequest(request)"
              >
                <q-tooltip>مشاهده درخواست</q-tooltip>
              </q-btn>
            </div>
          </div>
        </div>

        <div v-else class="empty-state">
          <div class="empty-icon">
            <q-icon name="assignment" size="42px" />
          </div>
          <h3>هنوز درخواستی ندارید</h3>
          <p>در حال حاضر هیچ درخواستی به شما ارجاع نشده است.</p>
        </div>
      </section>

      <!-- Quick Access -->
      <section class="quick-access">
        <div class="quick-access-content">
          <div class="quick-icon">
            <q-icon name="assignment_ind" size="27px" />
          </div>
          <div>
            <h3>مدیریت درخواست‌های کاری</h3>
            <p>درخواست‌های ارجاع‌شده را بررسی و وضعیت آن‌ها را مدیریت کنید.</p>
          </div>
        </div>

        <q-btn
          color="primary"
          unelevated
          label="رفتن به درخواست‌ها"
          icon-left="arrow_back"
          @click="$router.push({ name: 'TechnicianRequestList' })"
        />
      </section>
    </div>
  </q-page>
</template>

<script>
export default {
  name: "TechnicianDashboard",

  computed: {
    assignedRequests() {
      return this.$store.getters["requests/assignedRequests"] || [];
    },

    currentUser() {
      return this.$store.state.auth?.currentUser || {};
    },

    technicianName() {
      return (
        this.currentUser.fullName ||
        this.currentUser.name ||
        this.currentUser.firstName ||
        "اوستاکار"
      );
    },

    statistics() {
      const requests = this.assignedRequests;

      return [
        {
          key: "all",
          label: "کل درخواست‌ها",
          value: requests.length,
          description: "تمام درخواست‌های ارجاع‌شده",
          icon: "assignment",
          color: "blue",
        },
        {
          key: "assigned",
          label: "در انتظار شروع",
          value: requests.filter((item) =>
            ["assigned", "pending"].includes(item.status)
          ).length,
          description: "آماده برای شروع کار",
          icon: "schedule",
          color: "orange",
        },
        {
          key: "progress",
          label: "در حال انجام",
          value: requests.filter((item) => item.status === "in_progress")
            .length,
          description: "درخواست‌های فعال",
          icon: "engineering",
          color: "purple",
        },
        {
          key: "completed",
          label: "تکمیل‌شده",
          value: requests.filter((item) => item.status === "completed").length,
          description: "کارهای به پایان رسیده",
          icon: "task_alt",
          color: "green",
        },
      ];
    },

    recentRequests() {
      return [...this.assignedRequests]
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
        )
        .slice(0, 5);
    },
  },

  methods: {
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
        month: "short",
        day: "numeric",
      }).format(date);
    },

    openRequest(request) {
      this.$router.push({
        name: "TechnicianRequestList",
        query: { requestId: request.id },
      });
    },
  },
};
</script>

<style scoped>
.technician-dashboard {
  min-height: 100%;
  background: #f5f7fb;
  padding: 28px;
}

.page-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding: 30px;
  border-radius: 20px;
  color: #fff;
  background: linear-gradient(120deg, #244cff 0%, #5274ff 100%);
  box-shadow: 0 12px 30px rgba(36, 76, 255, 0.13);
}

.welcome-content {
  display: flex;
  align-items: center;
  gap: 18px;
}

.welcome-icon {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.17);
}

.welcome-label {
  margin-bottom: 8px;
  font-size: 13px;
  opacity: 0.85;
}

.welcome-section h1 {
  margin: 0 0 8px;
  font-size: 23px;
  font-weight: 800;
}

.welcome-section p {
  margin: 0;
  font-size: 13px;
  line-height: 1.9;
  opacity: 0.9;
}

.welcome-action {
  min-height: 44px;
  border-radius: 10px;
  font-weight: 700;
  flex-shrink: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin: 26px 0;
}

.stat-card {
  padding: 21px;
  border: 1px solid #edf0f6;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 5px 18px rgba(20, 35, 90, 0.035);
}

.stat-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-icon {
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 13px;
}

.stat-label {
  color: #647087;
  font-size: 13px;
  font-weight: 600;
}

.stat-bottom {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 20px;
}

.stat-bottom strong {
  color: #202b42;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.2;
}

.stat-bottom span {
  color: #98a1b2;
  font-size: 11px;
}

.stat-blue .stat-icon {
  color: #315cff;
  background: #edf1ff;
}

.stat-orange .stat-icon {
  color: #e99a24;
  background: #fff5e5;
}

.stat-purple .stat-icon {
  color: #8c62dc;
  background: #f3edff;
}

.stat-green .stat-icon {
  color: #22a576;
  background: #e8f8f1;
}

.content-card {
  padding: 24px;
  border: 1px solid #edf0f6;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 5px 18px rgba(20, 35, 90, 0.035);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.section-header h2 {
  margin: 0 0 7px;
  color: #202b42;
  font-size: 18px;
  font-weight: 800;
}

.section-header p {
  margin: 0;
  color: #8b95a7;
  font-size: 12px;
}

.view-all-btn {
  border-radius: 9px;
  font-weight: 700;
}

.recent-list {
  display: flex;
  flex-direction: column;
}

.request-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid #f0f2f7;
}

.request-item:last-child {
  border-bottom: 0;
}

.request-main {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.request-service-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: #315cff;
  border-radius: 14px;
  background: #eff2ff;
}

.request-info {
  min-width: 0;
}

.request-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 9px;
}

.request-title-row strong {
  color: #27344b;
  font-size: 14px;
}

.request-id {
  color: #929bad;
  font-size: 11px;
  direction: ltr;
}

.request-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 8px;
}

.request-meta span,
.request-address {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #7d8799;
  font-size: 11px;
}

.request-address {
  line-height: 1.7;
}

.request-meta .q-icon,
.request-address .q-icon {
  font-size: 15px;
}

.request-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.status-badge {
  padding: 7px 11px;
  font-size: 10px;
  font-weight: 700;
}

.status-assigned {
  color: #bd7a13;
  background: #fff3dc;
}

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

.empty-state {
  padding: 55px 20px;
  text-align: center;
}

.empty-icon {
  width: 75px;
  height: 75px;
  display: grid;
  place-items: center;
  margin: 0 auto 17px;
  color: #9aa8ca;
  border-radius: 22px;
  background: #f0f3fb;
}

.empty-state h3 {
  margin: 0 0 9px;
  color: #34415a;
  font-size: 16px;
  font-weight: 800;
}

.empty-state p {
  margin: 0;
  color: #929bad;
  font-size: 12px;
}

.quick-access {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-top: 22px;
  padding: 22px;
  border: 1px solid #e8edff;
  border-radius: 16px;
  background: #f0f3ff;
}

.quick-access-content {
  display: flex;
  align-items: center;
  gap: 14px;
}

.quick-icon {
  width: 49px;
  height: 49px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: #315cff;
  border-radius: 14px;
  background: #fff;
}

.quick-access h3 {
  margin: 0 0 6px;
  color: #263653;
  font-size: 14px;
  font-weight: 800;
}

.quick-access p {
  margin: 0;
  color: #7c89a5;
  font-size: 12px;
  line-height: 1.8;
}

.quick-access > .q-btn {
  min-height: 42px;
  border-radius: 9px;
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .technician-dashboard {
    padding: 20px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .technician-dashboard {
    padding: 13px;
  }

  .welcome-section {
    flex-direction: column;
    align-items: stretch;
    padding: 22px 18px;
    border-radius: 16px;
  }

  .welcome-content {
    align-items: flex-start;
    gap: 12px;
  }

  .welcome-icon {
    width: 48px;
    height: 48px;
    border-radius: 13px;
  }

  .welcome-section h1 {
    font-size: 17px;
  }

  .welcome-section p {
    font-size: 11px;
  }

  .welcome-action {
    width: 100%;
  }

  .stats-grid {
    gap: 10px;
    margin: 16px 0;
  }

  .stat-card {
    padding: 14px;
    border-radius: 13px;
  }

  .stat-icon {
    width: 37px;
    height: 37px;
  }

  .stat-label {
    font-size: 11px;
  }

  .stat-bottom {
    margin-top: 14px;
  }

  .stat-bottom strong {
    font-size: 25px;
  }

  .stat-bottom span {
    font-size: 10px;
  }

  .content-card {
    padding: 16px 13px;
    border-radius: 15px;
  }

  .section-header {
    align-items: flex-start;
  }

  .section-header h2 {
    font-size: 15px;
  }

  .section-header p {
    font-size: 10px;
  }

  .view-all-btn {
    font-size: 11px;
  }

  .request-item {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .request-main {
    width: 100%;
    align-items: flex-start;
    gap: 10px;
  }

  .request-service-icon {
    width: 42px;
    height: 42px;
  }

  .request-title-row strong {
    font-size: 12px;
  }

  .request-meta {
    gap: 9px;
  }

  .request-actions {
    width: 100%;
    justify-content: space-between;
    padding-right: 52px;
  }

  .quick-access {
    align-items: stretch;
    flex-direction: column;
    padding: 17px;
  }

  .quick-access > .q-btn {
    width: 100%;
  }
}

@media (max-width: 360px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 16px;
  }

  .request-actions {
    padding-right: 0;
  }
}
</style>
