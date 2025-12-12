function changeBackground(weather) {
    const videos = {
        "Clear": "https://assets.mixkit.co/videos/preview/mixkit-clear-sky-with-fast-moving-clouds-15091-large.mp4",
        "Clouds": "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-soft-clouds-2318-large.mp4",
        "Rain": "https://assets.mixkit.co/videos/preview/mixkit-raindrops-on-a-window-1714-large.mp4",
        "Snow": "https://assets.mixkit.co/videos/preview/mixkit-snow-falling-on-a-pine-tree-4458-large.mp4",
        "Thunderstorm": "https://assets.mixkit.co/videos/preview/mixkit-lightning-storm-in-the-clouds-4035-large.mp4",
        "Default": "https://assets.mixkit.co/videos/preview/mixkit-clear-blue-sky-with-the-sun-1706-large.mp4"
    };

    bgVideo.src = videos[weather] || videos.Default;
    bgVideo.load();
}
