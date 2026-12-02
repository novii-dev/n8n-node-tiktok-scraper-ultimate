# n8n node: Ultimate TikTok Scraper (no-limit)

Scrape TikTok profiles, videos, and hashtags to extract key data. Use search queries or direct URLs to gather post details, shares, hearts, followers, music data, and user info.

This community node runs the [Ultimate TikTok Scraper (no-limit)](https://apify.com/novi/tiktok-scraper-ultimate?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-tiktok-scraper-ultimate` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-tiktok-scraper-ultimate` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/novi/tiktok-scraper-ultimate?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Start URLs**<br>`startUrls` | List |  | Paste the TikTok URLs, and get the results immediately. Video, User, Search, User search, Tag, Music and Place are supported. |
| **Maximum number of items on output**<br>`maxItems` | Number | `20` | Maximum number of items that you want as output. Min: 20. Default: 200 |
| **Search Keywords**<br>`keywords` | List |  | Search keywords/terms you want to search from TikTok. |
| **Date Range (Only works in Search)**<br>`dateRange` | Option | `Default` | Date range for search. It uses the standard date filtering of TikTok search. |
| **Location / Region**<br>`location` | Option | `United States of America (the)` | Enables the actor to retrieve the results from that specific region/location, given by an ISO 3166-1 alpha-2 country code. |
| **Sort Type**<br>`sortType` | Option | `DEFAULT` | Sort type for search. |
| **Custom map function**<br>`customMapFunction` | Text |  | Function that takes each of the objects as argument and returns data that will be mapped by the function itself. This function is not intended for filtering, please don't use it for filtering purposes or you will get banned automatically. |
| **Include Search Keywords**<br>`includeSearchKeywords` | Boolean | `false` | If selected, a field will be added to each video with the search keyword that was used to find it. |
| **Output format**<br>`outputFormat` | Option | `Raw` | raw: full TikTok object. clean: flat object with computed metrics (engagement rate, views per hour, save-to-like ratio). ai: smallest, made for LLMs. customMapFunction receives the formatted item. |
| **Include transcript (add-on)**<br>`includeTranscript` | Boolean | `false` | Adds transcriptText, transcriptLanguage and transcriptSegments from the native TikTok captions. Charged only for videos that have captions. |
| **Transcript language**<br>`transcriptLanguage` | Text |  | Preferred caption language code, e.g. en. Falls back to the original captions. |
| **Comments per video**<br>`commentsPerPost` | Number | `0` | Adds a comments array to each video. Every comment and reply is charged as one result. |
| **Replies per comment**<br>`maxRepliesPerComment` | Number | `0` | Adds replies to each comment. Needs commentsPerPost. |
| **Download videos (add-on)**<br>`downloadVideos` | Boolean | `false` | Saves the MP4 without watermark to a key-value store and adds its URL to media.videoUrl. |
| **Download covers (add-on)**<br>`downloadCovers` | Boolean | `false` | Saves the cover image to a key-value store and adds its URL to media.coverUrl. |
| **Media key-value store name**<br>`mediaKvStoreName` | Text |  | Named key-value store for downloaded files. Empty: the default store of the run, which Apify deletes after the retention period. |
| **Exclude pinned posts**<br>`excludePinnedPosts` | Boolean | `false` | Skip pinned posts on profiles. |
| **Published after**<br>`oldestPostDateUnified` | Text |  | YYYY-MM-DD, ISO date-time, or a number of days (1 = today, UTC). |
| **Published before**<br>`newestPostDate` | Text |  | YYYY-MM-DD (inclusive, UTC), ISO date-time, or a number of days. |
| **Minimum likes**<br>`leastDiggs` | Number | `0` | Keep videos with at least this many likes. |
| **Maximum likes**<br>`mostDiggs` | Number | `0` | Keep videos with fewer likes than this number. |
| **Only AI-generated**<br>`onlyAiGenerated` | Boolean | `false` | Keep videos labeled by TikTok as AI-generated. |
| **Max scanned items**<br>`maxScanItems` | Number | `0` | With filters, stop after scanning this many items per URL or keyword. Default: 5 x maxItems, at least 300. |
| **Search type**<br>`searchType` | Option |  | What the keywords search for. |
| **Follower range**<br>`followerRange` | Option | `Default` | User search only. |
| **Profile type**<br>`profileType` | Option | `Default` | User search only. |
| **Search field**<br>`searchField` | Option | `Default` | User search only. |
| **Include error items**<br>`includeErrorItems` | Boolean | `false` | Also push failed inputs to the dataset as { isError, errorCode, errorMessage, inputType, input }. Not charged. They are always saved in the ERRORS record. |
| **Proxy URL**<br>`proxyUrl` | Text |  | Optional. Use it when TikTok only shows content to visitors from a specific country (e.g. trending videos from the home page URL for some regions, or region-restricted videos). Format: http://username:password@host:port (http, https, socks4 or socks5). Supported providers: Bright Data, Oxylabs, Deco |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "added_sound_music_info": {
    "album": "",
    "allow_offline_music_to_detail_page": false,
    "artists": [],
    "audition_duration": 65,
    "author": "Tuti Ganteng",
    "author_deleted": false,
    "author_position": null,
    "avatar_medium": {}
  },
  "ai_remix_info": {
    "has_entrance": false
  },
  "aigc_info": {
    "aigc_label_type": 2,
    "created_by_ai": true
  },
  "anchors": null,
  "anchors_extras": "",
  "animated_image_info": {
    "effect": 0,
    "type": 0
  },
  "author": {
    "accept_private_policy": false,
    "account_labels": null,
    "ad_cover_url": null,
    "advance_feature_item_order": null,
    "advanced_feature_info": null,
    "authority_status": 0,
    "avatar_168x168": {},
    "avatar_300x300": {}
  },
  "author_enable_visual_search": true,
  "author_user_id": 7270169308221801000,
  "aweme_acl": {
    "download_general": {},
    "download_mask_panel": {},
    "platform_list": null,
    "press_action_list": null,
    "share_action_list": null,
    "share_general": {},
    "share_list_status": 0
  },
  "aweme_id": "7713488704232312095",
  "aweme_type": 0,
  "banners": [
    {}
  ],
  "behind_the_song_music_ids": null,
  "behind_the_song_video_music_ids": null,
  "bodydance_score": 0,
  "bottom_products": null,
  "branded_content_accounts": null,
  "c2pa_info": {
    "aigc_src": "",
    "c2pa_extra_data": "{\"aigc_percentage_type\":0,\"has_invisible_watermark\":2,\"generate_server_task_id\":[]}",
    "dedup_err": "49, 0",
    "dedup_src": "",
    "is_capcut": false,
    "is_tiktok": false,
    "total_audio": 0,
    "total_err": 0
  },
  "cc_template_info": {
    "author_name": "",
    "clip_count": 0,
    "desc": "",
    "duration_milliseconds": 0,
    "related_music_id": "",
    "template_id": ""
  },
  "cha_list": [
    {}
  ],
  "challenge_position": null,
  "cmt_swt": false,
  "collect_stat": 0,
  "comment_at_tako_info": {
    "show_tako_account": 0
  }
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.6.2** (2026-12-02): fix the credential test, which called a non-existent Apify endpoint.
- **0.6.1** (2026-12-02): published from GitHub Actions with npm provenance; no code changes.
- **0.6.0** (2026-12-02): all current Actor input fields; one n8n item per result (before, a single item with the results under keys "0", "1", ...); the Actor's example (prefill) values are no longer added to your input; failed runs now raise a clear error.

## Links

- [Actor on Apify Store](https://apify.com/novi/tiktok-scraper-ultimate?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/novi/tiktok-scraper-ultimate/issues)

## License

[MIT](LICENSE.md)
