import { useMutation } from "@tanstack/react-query";
import { getInforUser, login, register } from "../api/userService";

export default function () {
  const onLogin = useMutation({
    mutationFn: async ({ username, password }) => {
      await login(username, password);
    },
    onSuccess: () => {
      window.location.href = "/";
    },
    onError: (err) => console.log(err.message),
  });

  const onRegister = useMutation({
    mutationFn: async ({
      username,
      password,
      email,
      fullName,
      confirmPassword,
    }) => {
      await register(username, password, email, fullName, confirmPassword);
    },
    onSuccess: () => {
      window.location.href = "/login";
    },
    onError: (err) => console.log(err.message),
  });

  const onInforUser = useMutation({
    mutationFn: async () => {
      await getInforUser();
    },
    onSuccess: () => {},
    onError: (err) => console.log(err.message),
  });
  return { onLogin, onRegister, onInforUser };
}
