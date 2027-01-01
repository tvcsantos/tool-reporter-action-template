# Maintaining the project

How maintainers and helpers handle issues, pull requests and releases. To
contribute a change, start with the [contributing guide](../CONTRIBUTING.md).

## Provide Support on Issues

Helping out other users with their questions is a really awesome way of
contributing to any community. It's not uncommon for most of the issues on an
open source projects being support-related questions by users trying to
understand something they ran into, or find their way around a known bug.

Sometimes, the `support` label will be added to things that turn out to actually
be other things, like bugs or feature requests. In that case, suss out the
details with the person who filed the original issue, add a comment explaining
what the bug is, and change the label from `support` to `bug` or `feature`. If
you can't do this yourself, @mention a maintainer so they can do it.

In order to help other folks out with their questions:

- Go to the issue tracker and [filter open issues by the `support`
  label][support-open-issues].
- Read through the list until you find something that you're familiar enough
  with to give an answer to.
- Respond to the issue with whatever details are needed to clarify the question,
  or get more details about what's going on.
- Once the discussion wraps up and things are clarified, either close the issue,
  or ask the original issue filer (or a maintainer) to close it for you.

Some notes on picking up support issues:

- Avoid responding to issues you don't know you can answer accurately.
- As much as possible, try to refer to past issues with accepted answers. Link
  to them from your replies with the `#123` format.
- Be kind and patient with users -- often, folks who have run into confusing
  things might be upset or impatient. This is OK. Try to understand where
  they're coming from, and if you're too uncomfortable with the tone, feel free
  to stay away or withdraw from the issue. (note: if the user is outright
  hostile or is violating the CoC,
  [refer to the Code of Conduct](../CODE_OF_CONDUCT.md) to resolve the
  conflict).

## Label Issues

One of the most important tasks in handling issues is labeling them usefully and
accurately. All other tasks involving issues ultimately rely on the issue being
classified in such a way that relevant parties looking to do their own tasks can
find them quickly and easily.

In order to label issues, [open up the list of unlabeled
issues][unlabeled-open-issues] and, **from newest to oldest**, read through each
one and apply issue labels according to the table below. If you're unsure about
what label to apply, skip the issue and try the next one: don't feel obligated
to label each and every issue yourself!

| Label           | Apply When                                                                                                                                                                                                                                                                                              | Notes                                                                                                                                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bug`           | Cases where the code (or documentation) is behaving in a way it wasn't intended to.                                                                                                                                                                                                                     | If something is happening that surprises the _user_ but does not go against the way the code is designed, it should use the `enhancement` label.                                                                                                                       |
| `critical`      | Added to `bug` issues if the problem described makes the code completely unusable in a common situation.                                                                                                                                                                                                |                                                                                                                                                                                                                                                                        |
| `documentation` | Added to issues or pull requests that affect any of the documentation for the project.                                                                                                                                                                                                                  | Can be combined with other labels, such as `bug` or `enhancement`.                                                                                                                                                                                                     |
| `duplicate`     | Added to issues or PRs that refer to the exact same issue as another one that's been previously labeled.                                                                                                                                                                                                | Duplicate issues should be marked and closed right away, with a message referencing the issue it's a duplicate of (with `#123`)                                                                                                                                        |
| `enhancement`   | Added to [feature requests](../CONTRIBUTING.md#suggest-a-feature), PRs, or documentation issues that are purely additive: the code or docs currently work as expected, but a change is being requested or suggested.                                                                                    |                                                                                                                                                                                                                                                                        |
| `help wanted`   | Applied by Committers to issues and PRs that they would like to get outside help for. Generally, this means it's lower priority for the maintainer team to itself implement, but that the community is encouraged to pick up if they so desire                                                          | Never applied on first-pass labeling.                                                                                                                                                                                                                                  |
| `in-progress`   | Applied by Committers to PRs that are pending some work before they're ready for review.                                                                                                                                                                                                                | The original PR submitter should @mention the team member that applied the label once the PR is complete.                                                                                                                                                              |
| `performance`   | This issue or PR is directly related to improving performance.                                                                                                                                                                                                                                          |                                                                                                                                                                                                                                                                        |
| `refactor`      | Added to issues or PRs that deal with cleaning up or modifying the project for the betterment of it.                                                                                                                                                                                                    |                                                                                                                                                                                                                                                                        |
| `starter`       | Applied by Committers to issues that they consider good introductions to the project for people who have not contributed before. These are not necessarily "easy", but rather focused around how much context is necessary in order to understand what needs to be done for this project in particular. | Existing project members are expected to stay away from these unless they increase in priority.                                                                                                                                                                        |
| `support`       | This issue is either asking a question about how to use the project, clarifying the reason for unexpected behavior, or possibly reporting a `bug` but does not have enough detail yet to determine whether it would count as such.                                                                      | The label should be switched to `bug` if reliable reproduction steps are provided. Issues primarily with unintended configurations of a user's environment are not considered bugs, even if they cause crashes.                                                        |
| `tests`         | This issue or PR either requests or adds primarily tests to the project.                                                                                                                                                                                                                                | If a PR is pending tests, that will be handled through the [PR review process](#review-pull-requests)                                                                                                                                                                  |
| `wontfix`       | Labelers may apply this label to issues that clearly have nothing at all to do with the project or are otherwise entirely outside of its scope/sphere of influence. Committers may apply this label and close an issue or PR if they decide to pass on an otherwise relevant issue.                     | The issue or PR should be closed as soon as the label is applied, and a clear explanation provided of why the label was used. Contributors are free to contest the labeling, but the decision ultimately falls on committers as to whether to accept something or not. |

## Clean Up Issues and PRs

Issues and PRs can go stale after a while. Maybe they're abandoned. Possibly the
team will just not have time to address them any time soon.

In these cases, they should be closed until they're brought up again or the
interaction starts over.

Issues and PRs that are stale for more than 30 days, they will be automatically
closed. If you stale open items you can close them manually by doing the
following:

- Search the issue tracker for issues or PRs, and add the term
  `updated:<=YYYY-MM-DD`, where the date is 30 days before today.
- Go through each issue _from oldest to newest_, and close them if **all the
  following are true**:
  - not opened by a maintainer
  - not marked as `critical`
  - not marked as `starter` or `help wanted` (these might stick around for a
    while, in general, as they're intended to be available)
  - no explicit messages in the comments asking for it to be left open
  - does not belong to a milestone
- Leave a message when closing saying "Cleaning up stale issue. Please reopen or
  ping us if and when you're ready to resume this. Check our contribution
  guidelines for more details."

## Review Pull Requests

While anyone can comment on a PR, add feedback, etc., PRs are only _approved_ by
team members with Issue Tracker or higher permissions.

PR reviews use
[GitHub's own review feature](https://help.github.com/articles/about-pull-request-reviews/),
which manages comments, approval, and review iteration.

Some notes:

- You may ask for minor changes ("nitpicks"), but consider whether they are
  really blockers to merging: try to err on the side of "approve, with
  comments".
- _ALL PULL REQUESTS_ should be covered by a test: either by a
  previously-failing test, an existing test that covers the entire functionality
  of the submitted code, or new tests to verify any new/changed behavior. All
  tests must also pass and follow established conventions. Test coverage should
  not drop, unless the specific case is considered reasonable by maintainers.
- Please make sure you're familiar with the code or documentation being updated,
  unless it's a minor change (spell checking, minor formatting, etc). You may
  @mention another project member who you think is better suited for the review,
  but still provide a non-approving review of your own.
- Be extra kind: people who submit code/doc contributions are putting themselves
  in a pretty vulnerable position, and have put time and care into what they've
  done (even if that's not obvious to you!) -- always respond with respect, be
  understanding, but don't feel like you need to sacrifice your standards for
  their sake, either. Just don't be a jerk about it?

## Publish a release

Run the **Release (Manual)** workflow from the **Actions** tab on `main`. Select
**Preview the release without writing or pushing** first to see what would
change. The workflow chooses the version from the commit messages, updates the
[changelog](../CHANGELOG.md), rebuilds `dist/` and creates the GitHub release. A
second workflow then moves the major version tag, such as `v3`, to the new
release.

## Attribution

This guide was adapted from
[weallcontribute](https://www.npmjs.com/package/weallcontribute)
`CONTRIBUTING.md`.

[support-open-issues]:
  https://github.com/tvcsantos/tool-reporter-action-template/issues?q=is%3Aopen+is%3Aissue+label%3Asupport
[unlabeled-open-issues]:
  https://github.com/tvcsantos/tool-reporter-action-template/issues?q=is%3Aopen+is%3Aissue+no%3Alabel
