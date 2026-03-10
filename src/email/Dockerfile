# Copyright The OpenTelemetry Authors
# SPDX-License-Identifier: Apache-2.0


FROM docker.io/library/ruby:3.4.7-slim-bookworm AS builder

COPY ./src/email/Gemfile Gemfile
COPY ./src/email/Gemfile.lock Gemfile.lock

RUN apt-get update && \
    apt-get install -y --no-install-recommends build-essential && \
    bundle install && \
    rm -rf /var/lib/apt/lists/*

FROM docker.io/library/ruby:3.4.7-slim-bookworm

COPY --from=builder /usr/local/bundle/ /usr/local/bundle/

# Remove bundler entirely from the image to avoid conflicts with
# Odigos-injected bundler (dual Thor vendored copies cause superclass mismatch).
# The app uses direct requires, so bundler is not needed at runtime.
RUN rm -rf /usr/local/bundle/gems/bundler-* \
           /usr/local/bundle/specifications/bundler-* \
           /usr/local/bundle/specifications/default/bundler-* \
           /usr/local/bundle/cache/bundler-* \
           /usr/local/bundle/bin/bundle \
           /usr/local/bundle/bin/bundler \
           /usr/local/lib/ruby/gems/3.4.0/gems/bundler-* \
           /usr/local/lib/ruby/gems/3.4.0/specifications/default/bundler-*

WORKDIR /email_server

COPY ./src/email/views/ views/

COPY ./src/email/.ruby-version .ruby-version
COPY ./src/email/Gemfile Gemfile
COPY ./src/email/Gemfile.lock Gemfile.lock
COPY ./src/email/email_server.rb email_server.rb

# Tell the Odigos Ruby init script to call Bundler.require programmatically.
# This triggers OTel initialization without needing `bundle exec` (which causes
# dual-bundler Thor conflicts when Odigos injects its own copy).
ENV REQUIRE_BUNDLER=true

EXPOSE ${EMAIL_PORT}
ENTRYPOINT ["ruby", "email_server.rb"]
