// swift-tools-version: 6.0
// The swift-tools-version declares the minimum version of Swift required to build this package.

import PackageDescription

let package = Package(
    name: "ToneGenUI",
    platforms: [
        .macOS(.v14),
        .iOS(.v17),
    ],
    products: [
        .library(
            name: "ToneGenUICore",
            targets: ["ToneGenUICore"]
        ),
        .library(
            name: "ToneGenUI",
            targets: ["ToneGenUI"]
        ),
    ],
    targets: [
        .target(
            name: "ToneGenUICore",
            path: "Sources/ToneGenUICore"
        ),
        .target(
            name: "ToneGenUI",
            dependencies: ["ToneGenUICore"],
            path: "Sources/ToneGenUI"
        ),
        .testTarget(
            name: "ToneGenUICoreTests",
            dependencies: ["ToneGenUICore"],
            path: "Tests/ToneGenUICoreTests"
        ),
        .testTarget(
            name: "ToneGenUITests",
            dependencies: ["ToneGenUI", "ToneGenUICore"],
            path: "Tests/ToneGenUITests"
        ),
    ]
)
