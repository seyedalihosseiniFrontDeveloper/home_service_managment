import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr";
const hubConnection = new HubConnectionBuilder()
  .withUrl(
    `${import.meta.env.MODE == "development" ? "http://" : "http://"}hubs`
  )
  .configureLogging(LogLevel.Information)
  .withAutomaticReconnect({
    nextRetryDelayInMilliseconds: (retryContext) => {
      console.log("retrycontext", retryContext);
      return 1000;
    },
  })
  .build();
export const addNotificationHandler = () => {
  hubConnection.on("Receive", (value) => {
    console.log("notify:value", value);
  });
  hubConnection.onclose((e) => {
    console.log("notify:close", e);
  });
  hubConnection.onreconnecting((e) => {
    console.log("notify:reconnecting", e);
  });
  hubConnection
    .start()
    .then(() => {})
    .catch((err) => {
      console.log("notify:error", err);
    });
};
