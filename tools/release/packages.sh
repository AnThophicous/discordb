#!/usr/bin/env bash
set -euo pipefail
built=$1
version=$(tools/release/version.sh)
tools=1.9.1
runtime=20251108
mkdir -p dist work
fetch() {
  curl -fsSL --retry 5 -o "$2" "$1"
  echo "$3  $2" | sha256sum -c -
}
fetch "https://github.com/AppImage/appimagetool/releases/download/$tools/appimagetool-x86_64.AppImage" work/appimagetool ed4ce84f0d9caff66f50bcca6ff6f35aae54ce8135408b3fa33abfc3cb384eb0
fetch "https://github.com/AppImage/type2-runtime/releases/download/$runtime/runtime-x86_64" work/runtime-x86_64 2fca8b443c92510f1483a883f60061ad09b46b978b2631c807cd873a47ec260d
fetch "https://github.com/AppImage/type2-runtime/releases/download/$runtime/runtime-aarch64" work/runtime-aarch64 00cbdfcf917cc6c0ff6d3347d59e0ca1f7f45a6df1a428a0d6d8a78664d87444
chmod +x work/appimagetool
for arch in x64 arm64; do
  [ "$arch" = x64 ] && go=amd64 machine=x86_64 || { go=arm64; machine=aarch64; }
  folder=work/$arch
  mkdir -p "$folder"
  tar -C "$folder" --strip-components 1 -xzf "$built/discordb-$version-linux-$arch-static.tar.gz"
  for shell in bash zsh fish; do "work/x64/discordb" --completions "$shell" > "$folder/discordb.$shell"; done
  export FOLDER=$folder GO_ARCH=$go VERSION=$version
  envsubst < tools/release/nfpm.yaml > "$folder/nfpm.yaml"
  for kind in deb rpm apk archlinux; do nfpm package --config "$folder/nfpm.yaml" --packager "$kind" --target dist/; done
  app=$folder/discordb.AppDir
  mkdir -p "$app/usr/bin"
  cp "$folder/discordb" "$app/usr/bin/"
  cp tools/release/discordb.desktop site/icon.svg "$app/"
  mv "$app/icon.svg" "$app/discordb.svg"
  ln -s usr/bin/discordb "$app/AppRun"
  ARCH=$machine work/appimagetool --appimage-extract-and-run --no-appstream --runtime-file "work/runtime-$machine" "$app" "dist/discordb-$version-$machine.AppImage"
done
ls -l dist
