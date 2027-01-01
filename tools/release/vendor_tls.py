import pathlib
import shutil
import sys

NAME = "static_tls"


def replace(path, old, new):
    text = path.read_text()
    if text.count(old) != 1:
        sys.exit(f"{path} doesn't have exactly one `{old}`")
    path.write_text(text.replace(old, new))


def main():
    root, package, library = (pathlib.Path(p) for p in sys.argv[1:4])
    place = root / NAME
    place.mkdir()
    for source in package.iterdir():
        if source.is_file() and not source.name.endswith("_tests.blood"):
            text = source.read_text()
            if source.suffix == ".blood":
                text = text.replace("tls.awslc", NAME)
            (place / source.name).write_text(text)
    for part in ("include", "lib"):
        shutil.copytree(library / part, place / "vendor" / part)
    manifest = place / "package.blood"
    text = manifest.read_text()
    manifest.write_text(text[: text.index("archives: [")] + text[text.index("common: Link") :])
    replace(manifest, 'deps: [Dep { name: "tls", caps', 'deps: [Dep { name: "tls", source: .Blood, caps')
    replace(
        manifest,
        'c_sources: ["tls_shim.c"]',
        'c_sources: ["tls_shim.c"]\n            include_dirs: ["vendor/include"]\n            lib_dirs: ["vendor/lib"]',
    )
    replace(root / "workspace.blood", '"toolkit"]', f'"toolkit", "{NAME}"]')
    replace(root / "toolkit" / "package.blood", 'name: "tls.awslc", source: .Blood,', f'name: "{NAME}",')
    main_file = root / "toolkit" / "src" / "main.blood"
    main_file.write_text(main_file.read_text().replace("tls.awslc", NAME))


main()
