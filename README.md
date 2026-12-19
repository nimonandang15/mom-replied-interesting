# Mom Replied "Interesting."

[![make.fun competition](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/nimonandang15/mom-replied-interesting/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/nimonandang15/mom-replied-interesting/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)

One reply for a group chat that has caught fire over nothing. No ruling, no truce speech — just the news that Mom has quietly read the whole thread and answered with the single most frightening word in the family vocabulary. After that, typing anything feels like volunteering.

The program writes this 18-word message to `/output/entry.txt`:

> Mom just read all 214 messages and replied only: 'Interesting.' Nobody here is brave enough to type next.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` is deterministic, takes no input, and refuses to write if the reply ever grows past the 25-word cap.

## License

MIT — see [LICENSE](LICENSE).
