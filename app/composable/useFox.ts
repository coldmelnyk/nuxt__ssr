interface IFox {
    img: string;
    link: string;
}

interface IFetchedFox {
    image: string;
    link: string;
}

export const useFox = async () => {
    const randomFox = ref<IFox | null>(null);

    const handleSetFox = (fox: IFox) => {
        randomFox.value = fox;
    };

    const fetchedFox = await useFetch<IFetchedFox>('/api/fox');
    if (fetchedFox && fetchedFox.data.value)
        handleSetFox({
            img: fetchedFox.data.value.image,
            link: fetchedFox.data.value.link
        });

    return { randomFox, handleSetFox };
};
