# Import engine

Supported initial formats: MP4, DOCX, UTF-8 TXT, JPEG, PNG and ZIP. Matching lowercases NFKC-normalized filename stems and treats runs of spaces/underscores/hyphens equivalently. Folders with colliding basenames are intentionally ambiguous. No fuzzy pairing is performed.

Review shows media, document, caption and channel before persistence. Matched pairs are initially selected; ambiguous, missing-media and missing-caption items require an explicit decision. A manually written caption can turn unmatched media into a ready record.

DOCX opens word/document.xml, preserves paragraphs, line breaks, tabs, decoded text, Unicode and emoji, and records hashtags/attribution without removing them from the caption. Formatting such as bold fonts is not reproduced as a rich text document. Browser document parsing runs in a dedicated worker with a timeout. Native shares the same parser locally.

Limits: 500 entries, 250 MB per media entry, 1 GB per batch/archive, 10 MB documents, 20 MB expanded DOCX XML and 200:1 compression ratio. Reject unsafe paths and XML DTD/entity declarations. Hash SHA-256 to skip duplicate media.

Browser import stages blobs and metadata in one IndexedDB transaction. Native copies authorized selected media into managed storage once, cleans staged files after failed commit, and keeps file references out of backup media payloads. Missing media can be relinked. Keep originals for recovery.


## V2
See MEDIA_ENGINE.md and IMPLEMENTATION_REPORT_V2.md for cancellation, managed-output preservation, native adapter capability limits and actual verification boundaries.
