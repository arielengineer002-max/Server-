import { useRouter } from "next/router"

const UnAuthorizedComponent = () => {
    const router = useRouter();
    router.push("/");
};

export default UnAuthorizedComponent;