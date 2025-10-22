import { defineStore } from "pinia";

export const useApiStore = defineStore("api", {
  state: () => ({
    status: "pending",
    loading: false,
    error: {
      errorStatus: 0,
      errorMsg: "",
    },
  }),
  actions: {
    setStatus(newStatus: string = "pending") {
      this.status = newStatus;
    },
    setLoading(val: boolean) {
      this.loading = val;
    },
    setError(statusCode: number, msg: string) {
      this.error.errorStatus = statusCode;
      this.error.errorMsg = msg;
    },
    clearError() {
      this.error.errorStatus = 0;
      this.error.errorMsg = "";
    },
  },
});
