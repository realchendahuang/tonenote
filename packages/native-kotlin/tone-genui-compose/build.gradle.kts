plugins {
    kotlin("jvm")
    kotlin("plugin.compose")
    id("org.jetbrains.compose")
}

kotlin {
    jvmToolchain(21)
}

dependencies {
    api(project(":tone-genui-core"))

    // Standard androidx.compose.* APIs via JetBrains Compose Multiplatform JVM target
    // 100% source-level compatible with Android Jetpack Compose without requiring Android SDK locally
    api("org.jetbrains.compose.runtime:runtime:1.12.2")
    api("org.jetbrains.compose.foundation:foundation:1.12.2")
    api("org.jetbrains.compose.material3:material3:1.9.0")
    api("org.jetbrains.compose.ui:ui:1.12.2")
    implementation(compose.desktop.currentOs)

    testImplementation(kotlin("test"))
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.11.0")
}

tasks.test {
    useJUnitPlatform()
    testLogging {
        events("passed", "skipped", "failed")
    }
}
