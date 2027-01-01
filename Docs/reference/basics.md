# Ids, times, pictures and requests

Small pieces that the rest uses.

## Ids

**`discordb.Snowflake.new(raw: u64) -> Snowflake`**  
An id from a number.

**`discordb.Snowflake.from_str(text: str) -> Snowflake`** †  
An id from a text. Every other kind of id has it too.

**`id.number() -> u64`**  
The number of the id.

**`id.created_at() -> std.time.Timestamp`**  
When the thing with this id was made.

**`user_id.mention() -> str`**  
Text that becomes the name of the person in a message.

**`channel.mention() -> str`**  
Text that becomes a link to the channel.

**`role_id.mention() -> str`**  
Text that becomes the name of the role.

**`command_id.mention(name: str) -> str`**  
Text that becomes a link to a command. The name has to be the same.

## Time

**`discordb.Time.now() -> Time`**  
The time now.

**`discordb.Time.unix(seconds: i64) -> Time`**  
A time from the seconds since 1970.

**`time.seconds() -> i64`**  
The seconds since 1970.

**`time.tag(style: TimeStyle = .DateTime) -> str`**  
Text that becomes a date in the time zone and language of each person.

## Image

**`discordb.Image.new(bytes: [u8]) -> Image`** †  
Reads the bytes of a PNG, JPEG, GIF, WebP or AVIF.

**`discordb.Image.sound(bytes: [u8]) -> Image`** †  
Reads the bytes of an MP3 or OGG.

## Request

**`discordb.File.new(name: str, data: Vec<u8>) -> File`**  
A file from its bytes.

**`discordb.File.text(name: str, text: str) -> File`**  
A text file.

**`file.describe(text: str) -> File`**  
What the file shows, for people who can't see it.

**`file.spoiler() -> File`**  
Covers the file until someone clicks it.

**`discordb.Request.get(path: str) -> Request`**  
A request for something discordb has no function for yet.

**`discordb.Request.post(path: str, body: str = "") -> Request`**  
The same, creating something.

**`discordb.Request.patch(path: str, body: str) -> Request`**  
The same, changing something.

**`discordb.Request.put(path: str, body: str = "") -> Request`**  
The same, replacing something.

**`discordb.Request.delete(path: str) -> Request`**  
The same, deleting something.

**`request.because(why: str) -> Request`**  
The reason for the audit log.

**`request.with_file(f: File) -> Request`**  
Adds a file to the request.

**`request.with_file_as(field: str, f: File) -> Request`**  
Adds a file under a field of its own.

**`request.with(name: str, value: str) -> Request`**  
Adds a parameter to the address.

**`request.show() -> str`**  
The method and the path, as they appear in errors.

**`response.read() -> T`** †  
Reads the answer into a struct of yours.

**`response.json() -> std.json.Value`** †  
Reads the answer as loose JSON.

**`response.text() -> str`**  
The answer as it came.

## Types

- `Time`: `at: std.time.Timestamp`
- `TimeStyle`: `.ShortTime`, `.LongTime`, `.ShortDate`, `.LongDate`, `.DateTime`, `.Full`, `.Relative`
- `Method`: `.Get`, `.Post`, `.Patch`, `.Put`, `.Delete`
- `File`: `name: str`, `data: Vec<u8>`, `description: str = ""`, `mime: str = "application/octet-stream"`
- `Request`: `method: Method`, `path: str`, `body: str = ""`, `files: Vec<File> = []`, `why: str = ""`
- `Response`: `status: u16`, `body: Vec<u8> = []`
- `RequestCounts`: `sent: u64 = 0`, `repeated: u64 = 0`, `limited: u64 = 0`, `refused: u64 = 0`
