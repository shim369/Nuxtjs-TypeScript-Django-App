<template>
    <div>
        <a href="#main" class="skip">本文へスキップ</a>
        <GlBackground />
        <Header />
        <main id="main">
            <slot />
        </main>
        <SiteFooter />
        <Explorer />
        <CustomCursor />
    </div>
</template>
