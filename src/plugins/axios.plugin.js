// eslint-disable
import axios from "axios";
import { Notify } from "quasar";

const onRequest = (request) => {
  return request;
};

const onRequestError = (error) => {
  return Promise.reject(error);
};

const onResponse = (response) => {
  return response.data;
};

const onResponseError = (error, app) => {
  let { $store } = app?.config?.globalProperties;

  const code = parseInt(error.response && error.response.status);

  let message = "خطا در سرور";
  switch (code) {
    case 401:
      $store.dispatch("account/logout");
      message = `توکن معتبر نمی باشد`;
      break;

    case 404:
    case 500:
    case 0:
      break;

    case 403:
      message = "شما دسترسی کافی را ندارید!";
      break;

    default:
      message = `${error.response?.data} ,Error code: ${code}`;
      break;
  }

  Notify.create({
    type: "negative",
    message: message,
    timeout: 5000,
  });

  return Promise.reject(error.response);
};

export default function (app) {
  let { $store } = app?.config?.globalProperties;
  // global axios defaults
  // if ($store.state.account.token != "")
  //   axios.defaults.headers.common[
  //     "Authorization"
  //   ] = `bearer ${$store.state.account.token}`;
  axios.defaults.baseURL =
    import.meta.env.MODE == "development"
      ? "http://"
      : `${window.location.protocol}//${window.location.hostname}:8087/v1/`;
  axios.defaults.timeout = 2 * 60 * 1000;
  axios.interceptors.request.use(onRequest, onRequestError);
  axios.interceptors.response.use(
    (response) => onResponse(response, app),
    (error) => onResponseError(error, app)
  );
}
