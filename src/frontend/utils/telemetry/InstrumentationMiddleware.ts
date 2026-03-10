// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { NextApiHandler } from 'next';

const InstrumentationMiddleware = (handler: NextApiHandler): NextApiHandler => {
  return handler;
};

export default InstrumentationMiddleware;
