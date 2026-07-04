export const corsUrl = (url) => {
    return  "https://corsproxy.io/?url=" +
        encodeURIComponent(url);
}